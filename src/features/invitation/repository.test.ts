import { beforeEach, describe, expect, it } from 'vitest';
import { fixtureInvitationRepository, resetFixtureInvitationState } from './repository';
import type { RsvpSubmission } from './schema';

const TOKEN = 'Ab12_cdefGhij_klmn';

function submission(answer: 'yes' | 'no'): RsvpSubmission {
  return {
    answer,
    guests: [],
    details: { mealChoice: 'classic', allergies: '', mobilityAssistance: false, note: '' },
    idempotencyKey: `rsvp:scope:${answer}`,
  };
}

describe('fixtureInvitationRepository', () => {
  beforeEach(() => resetFixtureInvitationState());

  it('resolves a valid token to the fixture invitation', async () => {
    const res = await fixtureInvitationRepository.resolveInvitation(TOKEN);
    expect(res.status).toBe('ok');
    if (res.status === 'ok') expect(res.invitation.householdLabel).toBe('The Nguyen family');
  });

  it('rejects malformed tokens', async () => {
    expect((await fixtureInvitationRepository.resolveInvitation('short')).status).toBe('invalid');
  });

  it('surfaces expired/revoked recovery states', async () => {
    expect((await fixtureInvitationRepository.resolveInvitation('expired-token')).status).toBe(
      'expired',
    );
    expect((await fixtureInvitationRepository.resolveInvitation('revoked-token')).status).toBe(
      'revoked',
    );
  });

  it('persists a submission so a later resolve sees it', async () => {
    await fixtureInvitationRepository.submitRsvp(TOKEN, submission('yes'));
    const res = await fixtureInvitationRepository.resolveInvitation(TOKEN);
    expect(res.status).toBe('ok');
    if (res.status === 'ok') expect(res.invitation.status).toBe('accepted');
  });
});
