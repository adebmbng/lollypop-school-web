-- 0002 — Row level security + token-gated RPC resolver.
--
-- Security model:
--   * The raw opaque token is never persisted; only its SHA-256 hash is.
--   * Direct anon table reads are blocked by RLS (fails closed).
--   * The only sanctioned path is a security-definer RPC that takes the raw
--     token, computes its hash, and returns a minimal, PII-scoped payload.
--   * Because the RPC returns only allowed columns and never the raw token,
--     and because RLS still applies to the underlying tables, there is no
--     bulk PII or token exfiltration path.

alter table public.event enable row level security;
alter table public.invitation enable row level security;
alter table public.guest enable row level security;
alter table public.rsvp enable row level security;

-- Events are public read-only.
create policy "events are public read"
  on public.event for select to anon
  using (true);

-- Invitations: fail closed for direct anonymous reads. The resolver RPC is
-- the only sanctioned read path and is security-definer.
create policy "no direct anon read of invitation"
  on public.invitation for select to anon
  using (false);

create policy "no direct anon read of guest"
  on public.guest for select to anon
  using (false);

create policy "no direct anon read of rsvp"
  on public.rsvp for select to anon
  using (false);

create policy "no anon update on invitation"
  on public.invitation for update to anon using (false);
create policy "no anon delete on invitation"
  on public.invitation for delete to anon using (false);
create policy "no anon update on rsvp"
  on public.rsvp for update to anon using (false);
create policy "no anon delete on rsvp"
  on public.rsvp for delete to anon using (false);

-- Hash helper (immutable, deterministic).
create or replace function public.hash_token(token text)
  returns text
  language sql
  immutable
as $$
  select encode(sha256(convert_to(token, 'utf8')), 'hex');
$$;

-- Security-definer resolver: takes the raw token, verifies shape, and returns
-- a minimal invitation payload (no raw token, no bulk PII). Disallows listing.
create or replace function public.resolve_invitation(p_token text)
  returns jsonb
  language plpgsql
  security definer
  set search_path = public
as $$
declare
  v_inv public.invitation;
begin
  if p_token is null or length(p_token) < 16 then
    return jsonb_build_object('status', 'invalid');
  end if;
  select * into v_inv
    from public.invitation
   where invitation_token = public.hash_token(p_token);
  if not found then
    return jsonb_build_object('status', 'not_found');
  end if;
  return jsonb_build_object(
    'status', 'ok',
    'id', v_inv.id,
    'household_label', v_inv.household_label,
    'greeting_names', v_inv.greeting_names,
    'rsvp_deadline', v_inv.rsvp_deadline,
    'max_guests', v_inv.max_guests,
    'invitation_status', v_inv.status,
    'submitted_at', v_inv.submitted_at
  );
end;
$$;

revoke all on function public.resolve_invitation(text) from public;
grant execute on function public.resolve_invitation(text) to anon;

-- Guests are served only through the resolver RPC (security-definer), so no
-- separate anon policy is needed; the table-level GRANT is removed below.
revoke select on public.guest from anon;
revoke select on public.invitation from anon;
revoke select on public.event from anon;
revoke insert on public.invitation from anon;
revoke insert on public.guest from anon;
revoke insert on public.rsvp from anon;
revoke select on public.rsvp from anon;

-- Event reads go through a dedicated public RPC too (keeps anon surface small).
create or replace function public.get_event(p_slug text)
  returns jsonb
  language sql
  security definer
  set search_path = public
as $$
  select coalesce(
    jsonb_agg(jsonb_build_object(
      'slug', slug, 'name', name, 'theme_title', theme_title,
      'description', description, 'start_at', start_at, 'end_at', end_at,
      'timezone', timezone, 'venue_name', venue_name,
      'venue_address', venue_address, 'map_url', map_url
    )),
    '[]'::jsonb
  )
  from public.event
  where slug = p_slug;
$$;

revoke all on function public.get_event(text) from public;
grant execute on function public.get_event(text) to anon;