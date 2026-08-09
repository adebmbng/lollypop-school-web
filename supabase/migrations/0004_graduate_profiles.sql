-- 0004 — Consent-aware graduate profiles, profile tokens, and private media.

-- Consent is a first-class column: a profile is only exposed when consent_granted.
create table if not exists public.graduate_profile (
  id                 uuid primary key default gen_random_uuid(),
  event_id           uuid not null references public.event(id) on delete cascade,
  profile_token      text not null unique,            -- SHA-256 hash of opaque profile token
  display_name       text not null,
  pronunciation      text not null default '',
  first_memory       text not null default '',
  favorite_activity  text not null default '',
  favorite_book      text not null default '',
  favorite_color     text not null default '',
  strength           text not null default '',
  dream_vignette     text not null default '',
  color_theme        text not null default 'story' check (color_theme in ('story','sky','garden','ember')),
  portrait_url       text,
  consent_granted    boolean not null default false,
  created_at         timestamptz not null default now()
);

-- Profile timeline stages.
create table if not exists public.profile_timeline (
  id           uuid primary key default gen_random_uuid(),
  profile_id   uuid not null references public.graduate_profile(id) on delete cascade,
  position     int not null,
  label        text not null,
  summary      text not null,
  created_at   timestamptz not null default now()
);

-- Private media are stored in a private storage bucket and delivered only via
-- short-lived signed URLs issued to an authorized profile resolution.
insert into storage.buckets (id, name, public)
values ('graduate-media', 'graduate-media', false)
on conflict (id) do nothing;

alter table public.graduate_profile enable row level security;
alter table public.profile_timeline enable row level security;

-- Fail closed for direct anon table access; profiles are served through the
-- security-definer resolver RPC below.
create policy "no direct anon read of graduate_profile"
  on public.graduate_profile for select to anon using (false);
create policy "no direct anon read of profile_timeline"
  on public.profile_timeline for select to anon using (false);
create policy "no anon update on graduate_profile"
  on public.graduate_profile for update to anon using (false);
create policy "no anon delete on graduate_profile"
  on public.graduate_profile for delete to anon using (false);
create policy "no anon write on profile_timeline"
  on public.profile_timeline for all to anon using (false);

-- Security-definer resolver: returns a profile ONLY when consent is granted
-- and the token hash matches. Returns no raw token and no unauthorized rows.
create or replace function public.resolve_profile(p_token text)
  returns jsonb
  language plpgsql
  security definer
  set search_path = public
as $$
declare
  v_prof public.graduate_profile;
  v_timeline jsonb;
begin
  if p_token is null or length(p_token) < 16 then
    return jsonb_build_object('status', 'invalid');
  end if;

  select * into v_prof
    from public.graduate_profile
   where profile_token = public.hash_token(p_token)
     and consent_granted = true;

  if not found then
    return jsonb_build_object('status', 'not_found');
  end if;

  select coalesce(
    jsonb_agg(jsonb_build_object('label', label, 'summary', summary) order by position),
    '[]'::jsonb
  ) into v_timeline
  from public.profile_timeline
  where profile_id = v_prof.id;

  return jsonb_build_object(
    'status', 'ok',
    'profile', jsonb_build_object(
      'display_name', v_prof.display_name,
      'pronunciation', v_prof.pronunciation,
      'first_memory', v_prof.first_memory,
      'favorite_activity', v_prof.favorite_activity,
      'favorite_book', v_prof.favorite_book,
      'favorite_color', v_prof.favorite_color,
      'strength', v_prof.strength,
      'dream_vignette', v_prof.dream_vignette,
      'color_theme', v_prof.color_theme,
      'portrait_url', v_prof.portrait_url
    ),
    'timeline', v_timeline
  );
end;
$$;

revoke all on function public.resolve_profile(text) from public;
grant execute on function public.resolve_profile(text) to anon;

-- Revocation: organizers set consent_granted = false; the profile and its
-- media stop being served immediately (RLS + signed-URL expiry).
create or replace function public.revoke_profile(p_profile_token text)
  returns void
  language sql
  security definer
  set search_path = public
as $$
  update public.graduate_profile
     set consent_granted = false
   where profile_token = public.hash_token(p_profile_token);
$$;

revoke all on function public.revoke_profile(text) from public;
grant execute on function public.revoke_profile(text) to service_role;