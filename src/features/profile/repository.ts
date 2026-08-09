import { profileFixture, profileTimelineFixture } from '@/content/fixtures/profile';
import { isValidTokenShape } from '@/features/invitation/tokens';
import type { GraduateProfile, ProfileTimeline } from './schema';

export type ProfileResolution =
  | { status: 'ok'; profile: GraduateProfile; timeline: ProfileTimeline }
  | { status: 'invalid' }
  | { status: 'revoked' };

/** Repository boundary for token-gated graduate profile reads. */
export interface ProfileRepository {
  resolveProfile(token: string): Promise<ProfileResolution>;
}

/**
 * Development repository backed by the fictional fixture. A real backend
 * replaces this with server-side token exchange + RLS + private media URLs
 * signed for the resolved invitation.
 */
export const fixtureProfileRepository: ProfileRepository = {
  async resolveProfile(token) {
    if (token === 'revoked-token') return { status: 'revoked' };
    if (!isValidTokenShape(token)) return { status: 'invalid' };
    // Any well-formed opaque token resolves to the fixture profile.
    return { status: 'ok', profile: profileFixture, timeline: profileTimelineFixture };
  },
};
