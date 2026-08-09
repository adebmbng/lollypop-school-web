-- 0003 — Seating: venue layout, seats, transactional holds, and RLS.

create table if not exists public.venue_layout (
  id                 uuid primary key default gen_random_uuid(),
  event_id           uuid not null references public.event(id) on delete cascade,
  name               text not null,
  stage_orientation  text not null default 'front'
                     check (stage_orientation in ('front','back','left','right')),
  rows               text[] not null,
  seats_per_row      int not null check (seats_per_row > 0),
  created_at         timestamptz not null default now()
);

create table if not exists public.seat (
  id            uuid primary key default gen_random_uuid(),
  layout_id     uuid not null references public.venue_layout(id) on delete cascade,
  label         text not null,
  row           text not null,
  position      int not null,
  accessible    boolean not null default false,
  state         text not null default 'available'
                check (state in ('available','selected','held','occupied','reserved','accessible')),
  unique (layout_id, label)
);

create index if not exists seat_layout_idx on public.seat(layout_id);

-- A hold is a short-lived claim on seats with an expiry. Confirmation marks
-- the seats occupied in the same transaction.
create table if not exists public.seat_hold (
  id            uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitation(id) on delete cascade,
  seat_ids      uuid[] not null,
  party_label   text not null,
  expires_at    timestamptz not null,
  status        text not null default 'active' check (status in ('active','confirmed','released')),
  created_at    timestamptz not null default now()
);

-- RLS: fail closed for direct anon table access; seating is served through
-- security-definer RPCs (acquire_seat_hold / confirm_seat_hold / get_seats).
alter table public.venue_layout enable row level security;
alter table public.seat enable row level security;
alter table public.seat_hold enable row level security;

create policy "no direct anon read of venue_layout"
  on public.venue_layout for select to anon using (false);
create policy "no direct anon read of seat"
  on public.seat for select to anon using (false);
create policy "no direct anon read of seat_hold"
  on public.seat_hold for select to anon using (false);
create policy "no anon write of seat"
  on public.seat for all to anon using (false);
create policy "no anon write of seat_hold"
  on public.seat_hold for all to anon using (false);

-- Public seat inventory (labels + states only) via a security-definer RPC.
create or replace function public.get_seats(p_event_slug text)
  returns jsonb
  language sql
  security definer
  set search_path = public
as $$
  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', s.id, 'label', s.label, 'row', s.row,
        'position', s.position, 'accessible', s.accessible, 'state', s.state
      )
      order by array_position(l.rows, s.row), s.position
    ),
    '[]'::jsonb
  )
  from public.seat s
  join public.venue_layout l on l.id = s.layout_id
  join public.event e on e.id = l.event_id
  where e.slug = p_event_slug;
$$;

revoke all on function public.get_seats(text) from public;
grant execute on function public.get_seats(text) to anon;

-- Transactional hold: acquires an exclusive row lock on the seats and verifies
-- they are still available before claiming them, so double booking is
-- impossible even under concurrency. Authorized by the invitation token hash.
create or replace function public.acquire_seat_hold(
  p_invitation_token text,
  p_seat_ids uuid[],
  p_party_label text,
  p_hold_seconds int default 300
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_inv public.invitation;
  v_hold public.seat_hold;
  v_conflicts uuid[] := '{}';
  v_seat uuid;
begin
  select * into v_inv
    from public.invitation
   where invitation_token = public.hash_token(p_invitation_token);
  if not found then
    return jsonb_build_object('status', 'unauthorized');
  end if;

  -- Lock the candidate seats and check availability.
  for v_seat in select unnest(p_seat_ids) loop
    perform 1 from public.seat where id = v_seat for update;
    if not exists (
      select 1 from public.seat
      where id = v_seat and state in ('available','accessible')
    ) then
      v_conflicts := v_conflicts || v_seat;
    end if;
  end loop;

  if array_length(v_conflicts, 1) > 0 then
    return jsonb_build_object('status', 'conflict', 'conflicts', v_conflicts);
  end if;

  update public.seat set state = 'held' where id = any(p_seat_ids);

  insert into public.seat_hold (invitation_id, seat_ids, party_label, expires_at)
  values (v_inv.id, p_seat_ids, p_party_label, now() + make_interval(secs => p_hold_seconds))
  returning * into v_hold;

  return jsonb_build_object('status', 'ok', 'hold_id', v_hold.id, 'expires_at', v_hold.expires_at);
end;
$$;

-- Confirm a hold: marks seats occupied in the same transaction, guarded by the
-- hold still being active and unexpired.
create or replace function public.confirm_seat_hold(
  p_hold_id uuid,
  p_invitation_token text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_hold public.seat_hold;
begin
  select * into v_hold from public.seat_hold where id = p_hold_id for update;
  if v_hold is null or v_hold.status <> 'active' or v_hold.expires_at < now() then
    return jsonb_build_object('status', 'expired');
  end if;

  -- Authorize: the hold must belong to this invitation token.
  if not exists (
    select 1 from public.invitation
    where id = v_hold.invitation_id
      and invitation_token = public.hash_token(p_invitation_token)
  ) then
    return jsonb_build_object('status', 'unauthorized');
  end if;

  if exists (
    select 1 from unnest(v_hold.seat_ids) sid
    join public.seat s on s.id = sid
    where s.state <> 'held'
  ) then
    return jsonb_build_object('status', 'conflict');
  end if;

  update public.seat set state = 'occupied' where id = any(v_hold.seat_ids);
  update public.seat_hold set status = 'confirmed' where id = p_hold_id;

  return jsonb_build_object('status', 'ok', 'seat_ids', v_hold.seat_ids);
end;
$$;

revoke all on function public.acquire_seat_hold(text, uuid[], text, int) from public;
grant execute on function public.acquire_seat_hold(text, uuid[], text, int) to anon;
revoke all on function public.confirm_seat_hold(uuid, text) from public;
grant execute on function public.confirm_seat_hold(uuid, text) to anon;