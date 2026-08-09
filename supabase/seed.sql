-- Seed data for local/dev. Insert a fictional event and one household
-- invitation. The token hash shown is for the opaque token
-- `Ab12_cdefGhij_klmn` (the dev fixture token) — computed with sha256.
-- NOTE: the hash below is a placeholder; recompute with the resolver before
-- apply if you change the token.

insert into public.event (
  slug, name, theme_title, description,
  start_at, end_at, timezone, venue_name, venue_address, map_url
) values (
  'kg-graduation-2026',
  'The Journey to Tomorrow',
  'The Journey to Tomorrow',
  'An evening celebrating our kindergarten graduates.',
  '2026-06-12 14:00:00-04',
  '2026-06-12 16:00:00-04',
  'America/New_York',
  'Meadow Hill Community Hall',
  '12 Orchard Lane, Maplewood',
  'https://maps.google.com/?q=Meadow+Hill+Community+Hall'
) on conflict (slug) do nothing;

-- Household invitation (token hash placeholder — see note above).
-- idempotent upsert keyed on invitation_token.
insert into public.invitation (
  event_id, invitation_token, household_label, greeting_names,
  rsvp_deadline, max_guests, status
)
select
  e.id, 'b3986fce8a407f0e6400acf2f0cf0ee1a1ba1a1ba1b3986fce',
  'The Nguyen family', array['Maya','Leo'],
  '2026-06-01 23:59:59-04', 4, 'pending'
from public.event e
where e.slug = 'kg-graduation-2026'
on conflict (invitation_token) do nothing;

-- Guests for that invitation.
insert into public.guest (invitation_id, first_name, confirmed)
select i.id, g.first_name, g.confirmed
from public.invitation i
cross join lateral (values
  ('Maya', false),
  ('Leo', false),
  ('You', true)
) as g(first_name, confirmed)
where i.household_label = 'The Nguyen family';