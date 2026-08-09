import type { Invitation } from '@/features/invitation/schema';

/**
 * Fictional household invitation resolved by a (future) server. The token is
 * opaque; the fixture only carries its hash. This is a clearly-labeled
 * reversible default until the Phase 3 backend is connected.
 */
export const invitationFixture: Invitation = {
  invitationTokenHash: 'b3986fce8a407f0e6400acf2f0cf0ee1a1ba1a1ba1b3986fce',
  householdLabel: 'The Nguyen family',
  greetingNames: ['Maya', 'Leo'],
  rsvpDeadline: '2026-06-01T23:59:59-04:00',
  eventSlug: 'kg-graduation-2026',
  maxGuests: 4,
  guests: [
    { id: 'g-1', firstName: 'Maya', confirmed: false },
    { id: 'g-2', firstName: 'Leo', confirmed: false },
    { id: 'g-3', firstName: 'You', confirmed: true },
  ],
  status: 'pending',
  submittedAt: null,
};
