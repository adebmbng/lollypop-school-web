import { useEffect, useState } from 'react';
import { fixtureInvitationRepository } from './repository';
import type { InvitationResolution } from './repository';

export type InvitationState =
  | { status: 'validating'; token: string }
  | {
      status: 'loaded';
      token: string;
      invitation: NonNullable<Extract<InvitationResolution, { status: 'ok' }>['invitation']>;
    }
  | { status: 'invalid'; token: string }
  | { status: 'expired'; token: string }
  | { status: 'revoked'; token: string };

/**
 * Resolves an invitation token through the repository boundary. The raw token
 * is only ever held transiently in memory/URL; local state is keyed by its
 * hash (see rsvpDraft).
 */
export function useInvitation(token: string): InvitationState {
  const [state, setState] = useState<InvitationState>({ status: 'validating', token });

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'validating', token });
    fixtureInvitationRepository
      .resolveInvitation(token)
      .then((resolution) => {
        if (cancelled) return;
        if (resolution.status === 'ok') {
          setState({ status: 'loaded', token, invitation: resolution.invitation });
        } else {
          setState({ status: resolution.status, token });
        }
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'invalid', token });
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  return state;
}
