import { eventSchema } from '@/features/event/schema';
import type { Event } from '@/features/event/schema';

/**
 * Development event fixture for Lollypop Preschool Bandung.
 *
 * The public school location and contact channel below are verified facts from
 * the school's branch page and Indonesian education registry. The ceremony
 * date, schedule, guest data, and operational arrangements remain fixtures
 * until the organizer approves them for production (see fixture policy).
 */
export const eventFixture: Event = eventSchema.parse({
  id: 'evt_kg_grad_2026',
  slug: 'kg-graduation-2026',
  name: 'Kindergarten Graduation Celebration',
  themeTitle: 'The Journey to Tomorrow',
  schoolDisplayName: 'Lollypop Preschool Bandung',
  classDisplayName: 'Kindergarten Class of 2026',
  description:
    'Join us for a joyful morning as our kindergarten graduates take their first big step toward tomorrow.',
  startAt: '2026-06-12T09:00:00+07:00',
  endAt: '2026-06-12T11:00:00+07:00',
  timezone: 'Asia/Jakarta',
  doorsOpenAt: '2026-06-12T08:30:00+07:00',
  rsvpDeadline: '2026-06-05T23:59:00+07:00',
  venueName: 'Lollypop Preschool Bandung',
  venueAddress: 'Jl. Cipaganti No. 47, Pasteur, Sukajadi, Kota Bandung, Jawa Barat, Indonesia',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Lollypop+Preschool+Bandung%2C+Jl.+Cipaganti+No.+47%2C+Bandung%2C+Jawa+Barat',
  contactDisplayName: 'Lollypop Preschool Bandung',
  contactChannel: '0811 8818 188 · info@lollypoppreschool.com',
  dressGuidance: 'Sunday best. Kids are welcome to dress up as much as they like.',
  arrivalGuidance:
    'Ceremony timing, parking, and drop-off arrangements require organizer confirmation.',
  accessibilitySummary:
    'Please contact the school before the event to confirm step-free access and any seating needs.',
  locale: 'id-ID',
  status: 'published',
  seatingEnabled: false,
  selfieRevealEnabled: false,
  publicMetadata: {
    heroHeadline: 'Every big dream begins with one tiny step.',
    ogTitle: 'The Journey to Tomorrow — Lollypop Preschool Bandung Graduation',
    updates: [
      {
        title: 'Planning note',
        body: 'The school location is verified. Ceremony timing and event-day arrangements remain development fixtures until the organizer confirms them.',
      },
    ],
    venueNotes: {
      parking:
        'Parking and drop-off arrangements are event-specific; please confirm them with the school before attending.',
      transport:
        'Use the map link for current directions and allow extra time for traffic on Jalan Cipaganti.',
      directionsNote:
        'The ceremony venue is on the Lollypop Preschool Bandung school campus at Jl. Cipaganti No. 47, Bandung. Keep this address available if the map service is unavailable.',
    },
  },
});
