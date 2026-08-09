-- 0001 — Core tables for the tokenized invitation/RSVP backend.
-- Applied via `supabase db push`. RLS is enabled but policies are in 0002.

create extension if not exists "pgcrypto";

-- Events: public, read-only to anonymous clients.
create table if not exists public.event (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  name          text not null,
  theme_title   text not null,
  description   text not null default '',
  start_at      timestamptz not null,
  end_at        timestamptz not null,
  timezone      text not null,
  venue_name    text not null,
  venue_address text not null,
  map_url       text not null default '',
  created_at    timestamptz not null default now()
);

-- Household invitations. The token column stores a SHA-256 hash of the
-- opaque token (server-side), never the raw token.
create table if not exists public.invitation (
  id                 uuid primary key default gen_random_uuid(),
  event_id           uuid not null references public.event(id) on delete cascade,
  invitation_token   text not null unique,          -- SHA-256 hash of opaque token
  household_label    text not null,
  greeting_names     text[] not null,
  rsvp_deadline      timestamptz not null,
  max_guests         int not null check (max_guests > 0),
  status             text not null default 'pending'
                     check (status in ('pending','accepted','declined')),
  submitted_at       timestamptz,
  created_at         timestamptz not null default now()
);

create index if not exists invitation_event_idx on public.invitation(event_id);

-- Guests within a household.
create table if not exists public.guest (
  id            uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitation(id) on delete cascade,
  first_name    text not null,
  confirmed     boolean not null default false,
  created_at    timestamptz not null default now()
);

create index if not exists guest_invitation_idx on public.guest(invitation_id);

-- RSVP responses. Meal/allergies/assistance are approved operational needs.
create table if not exists public.rsvp (
  id                 uuid primary key default gen_random_uuid(),
  invitation_id      uuid not null references public.invitation(id) on delete cascade,
  answer             text not null check (answer in ('yes','no')),
  meal_choice        text not null default 'classic'
                     check (meal_choice in ('classic','vegetarian','vegan','none')),
  allergies          text not null default '',
  mobility_assistance boolean not null default false,
  note               text not null default '',
  idempotency_key    text not null,
  submitted_at       timestamptz not null default now(),
  unique (invitation_id, idempotency_key)          -- idempotent submission
);

create index if not exists rsvp_invitation_idx on public.rsvp(invitation_id);

-- Base grants. PostgREST requires table-level GRANT in addition to RLS
-- policies; row filtering is enforced by the policies in 0002.
grant select on public.event to anon;
grant select on public.invitation to anon;
grant select on public.guest to anon;
grant insert on public.invitation to anon;
grant insert on public.guest to anon;
grant insert on public.rsvp to anon;
grant select on public.rsvp to anon;