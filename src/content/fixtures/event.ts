import { eventSchema } from '@/features/event/schema';
import type { Event } from '@/features/event/schema';

/**
 * Fictional event fixture — every value is invented and must be replaced by
 * organizer-approved production data before launch (see fixture policy).
 * Parsed at module load so an invalid fixture fails loudly in dev/CI.
 */
export const eventFixture: Event = eventSchema.parse({
  id: 'evt_kg_grad_2026',
  slug: 'kg-graduation-2026',
  name: 'Kindergarten Graduation Celebration',
  themeTitle: 'The Journey to Tomorrow',
  schoolDisplayName: 'Lollypop School',
  classDisplayName: 'Kindergarten Class of 2026',
  description:
    'Join us for a joyful morning as our kindergarten graduates take their first big step toward tomorrow.',
  startAt: '2026-06-12T14:00:00-04:00',
  endAt: '2026-06-12T16:00:00-04:00',
  timezone: 'America/New_York',
  doorsOpenAt: '2026-06-12T13:30:00-04:00',
  rsvpDeadline: '2026-06-05T23:59:00-04:00',
  venueName: 'Meadow Hill Community Hall',
  venueAddress: '12 Orchard Lane, Maplewood',
  mapUrl: 'https://example.com/map/meadow-hill',
  contactDisplayName: 'Ms. Rivera, Head of Kindergarten',
  contactChannel: 'kg-graduation@lollypop.example',
  dressGuidance: 'Sunday best. Kids are welcome to dress up as much as they like.',
  arrivalGuidance: 'Doors open 30 minutes before the ceremony. Please arrive by start time.',
  accessibilitySummary:
    'The hall is fully step-free with an accessible entrance, seating, and restrooms.',
  locale: 'en',
  status: 'published',
  seatingEnabled: false,
  selfieRevealEnabled: false,
  publicMetadata: {
    heroHeadline: 'Every big dream begins with one tiny step.',
    ogTitle: 'The Journey to Tomorrow — Lollypop School Graduation',
  },
});
