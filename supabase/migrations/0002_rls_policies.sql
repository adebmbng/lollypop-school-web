-- 0002 — Row level security.
--
-- The anon key may only:
--   * read an invitation by its token hash (never the raw token, never a list),
--   * read the guests of the invitation it resolved,
--   * but may NOT read the invitation_token column except via the hashable
--     equality function, and may NOT read the raw token anywhere.
--
-- The raw opaque token is never persisted; only its SHA-256 hash is. The
-- client sends the raw token to a resolver function that computes the hash
-- server-side.

alter table public.event enable row level security;
alter table public.invitation enable row level security;
alter table public.guest enable row level security;
alter table public.rsvp enable row level security;

-- Events are public read-only.
create policy "events are public read"
  on public.event
  for select to anon
  using (true);

-- Invitation reads are only allowed by token hash equality. Because the raw
-- token is stored only as a hash, selecting by the hash is the only safe gate.
create or replace function public.hash_token(token text)
  returns text
  language sql
  immutable
  security definer
as $$
  select encode(sha256(convert_to(token, 'utf8')), 'hex');
$$;

create policy "invitation readable by its token hash"
  on public.invitation
  for select to anon
  using (hash_token(current_setting('request.jwt.claims', true)::json ->> 'invitation_token') = invitation_token);

-- Guests of an invitation are readable only for the resolved invitation.
create policy "guests readable for resolved invitation"
  on public.guest
  for select to anon
  using (
    invitation_id in (
      select id from public.invitation
      where hash_token(current_setting('request.jwt.claims', true)::json ->> 'invitation_token') = invitation_token
    )
  );

-- RSVP submissions are insert-only for anon, and only for the resolved
-- invitation. Reads of rsvp are not exposed to anon.
create policy "rsvp insert for resolved invitation"
  on public.rsvp
  for insert to anon
  with check (
    invitation_id in (
      select id from public.invitation
      where hash_token(current_setting('request.jwt.claims', true)::json ->> 'invitation_token') = invitation_token
    )
  );

-- No anon read/update/delete on invitation or rsvp beyond the above.
create policy "no anon update on invitation"
  on public.invitation
  for update to anon
  using (false);

create policy "no anon delete on invitation"
  on public.invitation
  for delete to anon
  using (false);

create policy "no anon read of rsvp"
  on public.rsvp
  for select to anon
  using (false);

create policy "no anon update on rsvp"
  on public.rsvp
  for update to anon
  using (false);

create policy "no anon delete on rsvp"
  on public.rsvp
  for delete to anon
  using (false);