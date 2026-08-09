import { invitationFixture } from '@/content/fixtures/invitation';
import type { Invitation, RsvpSubmission } from './schema';
import { isValidTokenShape } from './tokens';

export type InvitationResolution =
  | { status: 'ok'; invitation: Invitation }
  | { status: 'invalid' }
  | { status: 'expired' }
  | { status: 'revoked' };

/** Repository boundary for token-gated invitation reads/writes. */
export interface InvitationRepository {
  /** Resolve an opaque invitation token server-side to a minimal response. */
  resolveInvitation(token: string): Promise<InvitationResolution>;
  /** Submit an RSVP idempotently; returns the updated invitation. */
  submitRsvp(token: string, submission: RsvpSubmission): Promise<Invitation>;
}

// In-memory, token-scoped state for the development fixture so a submitted
// RSVP is observed by a later resolve() (e.g. on the confirmation page). A
// real backend replaces this with server-side token resolution + RLS writes.
const submittedByToken = new Map<string, Invitation>();

/** Reset the fixture's in-memory state (used in tests). */
export function resetFixtureInvitationState(): void {
  submittedByToken.clear();
}

/**
 * Development repository backed by the fictional fixture. A real backend
 * replaces this with server-side token resolution + RLS-backed writes.
 */
export const fixtureInvitationRepository: InvitationRepository = {
  async resolveInvitation(token) {
    // Recovery sentinels are allowed to be short for tests/demo.
    if (token === 'expired-token') return { status: 'expired' };
    if (token === 'revoked-token') return { status: 'revoked' };
    if (!isValidTokenShape(token)) return { status: 'invalid' };
    const submitted = submittedByToken.get(token);
    return { status: 'ok', invitation: submitted ?? invitationFixture };
  },

  async submitRsvp(token, submission) {
    // "Idempotent" in the fixture: recompute a fresh state from the current.
    const updated: Invitation = {
      ...invitationFixture,
      status: submission.answer === 'yes' ? 'accepted' : 'declined',
      guests: submission.guests,
      submittedAt: new Date().toISOString(),
    };
    submittedByToken.set(token, updated);
    return updated;
  },
};
