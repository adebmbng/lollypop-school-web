-- 0004 — Consent-aware graduate profiles, profile tokens, and private media.
-- Live application BLOCKED (no linked project); committed as reviewed artifacts.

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

-- A profile is readable only by its token hash (server resolves the opaque
-- token to its hash), and only when consent is granted.
create policy "graduate_profile by token hash and consent"
  on public.graduate_profile for select to anon
  using (
    consent_granted = true
    and hash_token(current_setting('request.jwt.claims', true)::json ->> 'profile_token') = profile_token
  );

create policy "profile_timeline by parent profile"
  on public.profile_timeline for select to anon
  using (
    profile_id in (
      select id from public.graduate_profile
      where consent_granted = true
        and hash_token(current_setting('request.jwt.claims', true)::json ->> 'profile_token') = profile_token
    )
  );

create policy "no anon update on graduate_profile"
  on public.graduate_profile for update to anon using (false);
create policy "no anon delete on graduate_profile"
  on public.graduate_profile for delete to anon using (false);

-- Revocation: organizers set consent_granted = false; the profile and its
-- media stop being served immediately (RLS + signed-URL expiry).
create or replace function public.revoke_profile(p_profile_token text)
returns void
language sql
security definer
as $$
  update public.graduate_profile
     set consent_granted = false
   where profile_token = hash_token(p_profile_token);
$$;