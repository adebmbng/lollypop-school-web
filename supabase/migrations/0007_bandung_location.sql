-- 0007 — Replace the old development venue with the verified Bandung school location.
-- Event date, schedule, and invitation data remain organizer-controlled fixtures.

update public.event
set venue_name = 'Lollypop Preschool Bandung',
    venue_address = 'Jl. Cipaganti No. 47, Pasteur, Sukajadi, Kota Bandung, Jawa Barat, Indonesia',
    map_url = 'https://www.google.com/maps/search/?api=1&query=Lollypop+Preschool+Bandung%2C+Jl.+Cipaganti+No.+47%2C+Bandung%2C+Jawa+Barat'
where slug = 'kg-graduation-2026';

update public.venue_layout as layout
set name = 'Lollypop Preschool Bandung'
from public.event as event
where layout.event_id = event.id
  and event.slug = 'kg-graduation-2026';
