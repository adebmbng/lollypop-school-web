-- Seed data for local/dev. Mirrors the frontend dev fixtures so the same
-- tokens work end-to-end. The opaque tokens below are hashed with SHA-256 at
-- the app boundary; only the hash is stored.

-- Dev invitation token: Ab12_cdefGhij_klmn
--   sha256('Ab12_cdefGhij_klmn') = 374c220623021ff8e4cf90b4b30ed432aba9823c6eaa6d00603fb46477f27d9d
-- Dev profile token:    Ab12_cdefGhij_klmn  (same hash, profile-scoped)

insert into public.event (
  slug, name, theme_title, description,
  start_at, end_at, timezone, venue_name, venue_address, map_url
) values (
  'kg-graduation-2026',
  'The Journey to Tomorrow',
  'The Journey to Tomorrow',
  'Join us for a joyful morning as our kindergarten graduates take their first big step toward tomorrow.',
  '2026-06-12 09:00:00+07',
  '2026-06-12 11:00:00+07',
  'Asia/Jakarta',
  'Lollypop Preschool Bandung',
  'Jl. Cipaganti No. 47, Pasteur, Sukajadi, Kota Bandung, Jawa Barat, Indonesia',
  'https://www.google.com/maps/search/?api=1&query=Lollypop+Preschool+Bandung%2C+Jl.+Cipaganti+No.+47%2C+Bandung%2C+Jawa+Barat'
) on conflict (slug) do nothing;

-- Household invitation.
insert into public.invitation (
  event_id, invitation_token, household_label, greeting_names,
  rsvp_deadline, max_guests, status
)
select
  e.id, '374c220623021ff8e4cf90b4b30ed432aba9823c6eaa6d00603fb46477f27d9d',
  'The Nguyen family', array['Maya','Leo'],
  '2026-06-05 23:59:00+07', 4, 'pending'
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
where i.household_label = 'The Nguyen family'
on conflict do nothing;

-- Consented graduate profile for Maya.
insert into public.graduate_profile (
  event_id, profile_token, display_name, pronunciation, first_memory,
  favorite_activity, favorite_book, favorite_color, strength, dream_vignette,
  color_theme, consent_granted
)
select
  e.id, '374c220623021ff8e4cf90b4b30ed432aba9823c6eaa6d00603fb46477f27d9d',
  'Maya', 'MY-uh', 'Holding the big red ball in the sensory garden.',
  'Building castles with the giant wooden blocks.',
  'The Very Hungry Caterpillar', 'Sky blue',
  'Helping friends find their calm.',
  'Maya dreams of flying a rocket made of paper and stardust.',
  'sky', true
from public.event e
where e.slug = 'kg-graduation-2026'
on conflict (profile_token) do nothing;

insert into public.profile_timeline (profile_id, position, label, summary)
select p.id, s.position, s.label, s.summary
from public.graduate_profile p
cross join lateral (values
  (0, 'First steps here', 'Arrived in the autumn, curious and bright-eyed.'),
  (1, 'Learning to share', 'Found her favorite blocks and a new best friend.'),
  (2, 'Growing brave', 'Led the class through the story corner.'),
  (3, 'Ready for tomorrow', 'Graduating with a heart full of wonder.')
) as s(position, label, summary)
where p.display_name = 'Maya'
on conflict (profile_id, position) do update
  set label = excluded.label,
      summary = excluded.summary;

-- Venue layout and seats (mirrors the seating fixture).
insert into public.venue_layout (event_id, name, stage_orientation, rows, seats_per_row)
select e.id, 'Lollypop Preschool Bandung', 'front', array['A','B','C','D','E'], 8
from public.event e
where e.slug = 'kg-graduation-2026'
on conflict do nothing;

insert into public.seat (layout_id, label, row, position, accessible, state)
select l.id, s.label, s.row, s.position, s.accessible, s.state
from public.venue_layout l
cross join lateral (values
  ('A1','A',0,false,'occupied'), ('A2','A',1,false,'available'),
  ('A7','A',6,true,'available'),   ('A8','A',7,true,'available'),
  ('B1','B',0,false,'available'),  ('C4','C',3,false,'reserved'),
  ('E8','E',7,false,'occupied')
) as s(label, row, position, accessible, state)
where l.name = 'Lollypop Preschool Bandung'
on conflict (layout_id, label) do nothing;
