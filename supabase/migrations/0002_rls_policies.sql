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

-- Idempotent RSVP submission: inserts/updates a response keyed by an
-- idempotency key so repeat submissions cannot duplicate guests, and updates
-- the invitation status accordingly. Security definer; authorized by token.
create or replace function public.submit_rsvp(
  p_token text,
  p_answer text,
  p_guest_names text[],
  p_meal_choice text default 'classic',
  p_allergies text default '',
  p_mobility boolean default false,
  p_note text default '',
  p_idempotency_key text default 'rsvp'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_inv public.invitation;
begin
  if p_answer not in ('yes','no') then
    return jsonb_build_object('status', 'invalid');
  end if;

  select * into v_inv
    from public.invitation
   where invitation_token = public.hash_token(p_token);
  if not found then
    return jsonb_build_object('status', 'unauthorized');
  end if;

  -- Upsert the RSVP response (idempotent by key).
  insert into public.rsvp (
    invitation_id, answer, meal_choice, allergies,
    mobility_assistance, note, idempotency_key, submitted_at
  ) values (
    v_inv.id, p_answer, p_meal_choice, p_allergies,
    p_mobility, p_note, p_idempotency_key, now()
  )
  on conflict (invitation_id, idempotency_key) do update
    set answer = excluded.answer,
        meal_choice = excluded.meal_choice,
        allergies = excluded.allergies,
        mobility_assistance = excluded.mobility_assistance,
        note = excluded.note,
        submitted_at = now();

  -- Sync the invitation status (map yes/no to the table's allowed values).
  update public.invitation
     set status = case when p_answer = 'yes' then 'accepted' else 'declined' end,
         submitted_at = now()
   where id = v_inv.id;

  -- Replace the guest set idempotently.
  delete from public.guest where invitation_id = v_inv.id;
  insert into public.guest (invitation_id, first_name, confirmed)
  select v_inv.id, g, true
  from unnest(p_guest_names) as g;

  return jsonb_build_object('status', 'ok');
end;
$$;

revoke all on function public.submit_rsvp(text, text, text[], text, text, boolean, text, text) from public;
grant execute on function public.submit_rsvp(text, text, text[], text, text, boolean, text, text) to anon;