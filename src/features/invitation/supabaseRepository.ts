import type { SupabaseClient } from '@supabase/supabase-js';
import type { InvitationRepository } from './repository';
import type { Invitation } from './schema';

interface ResolveInvitationResult {
  status: 'ok' | 'invalid' | 'not_found';
  id?: string;
  household_label?: string;
  greeting_names?: string[];
  rsvp_deadline?: string;
  max_guests?: number;
  invitation_status?: string;
  submitted_at?: string | null;
}

/**
 * Supabase-backed invitation repository. Uses the security-definer resolver
 * RPC (migration 0002) so the raw token is never persisted and RLS is the
 * enforcement layer. Active only when the client is configured; otherwise the
 * app uses the fixture repository.
 */
export function createSupabaseInvitationRepository(db: SupabaseClient): InvitationRepository {
  return {
    async resolveInvitation(token) {
      const { data, error } = await db.rpc('resolve_invitation', {
        p_token: token,
      });
      const result = data as unknown as ResolveInvitationResult | null;
      if (error || !result) return { status: 'invalid' };

      if (result.status === 'invalid') return { status: 'invalid' };
      if (result.status === 'not_found') return { status: 'invalid' };

      // The current resolver exposes the authorized household names as
      // greeting_names. Keep the RSVP guest step usable until the backend
      // resolver adds its richer guest projection.
      const guestNames = result.greeting_names ?? [];

      const invitation: Invitation = {
        invitationTokenHash: '', // resolved server-side; not echoed to client
        householdLabel: result.household_label ?? 'Your family',
        greetingNames: result.greeting_names ?? [],
        rsvpDeadline: result.rsvp_deadline ?? new Date().toISOString(),
        eventSlug: '', // resolved from the event endpoint separately
        maxGuests: result.max_guests ?? 1,
        guests: guestNames.map((firstName, index) => ({
          id: `guest-${index + 1}`,
          firstName,
          confirmed: false,
        })),
        status:
          result.invitation_status === 'accepted'
            ? 'accepted'
            : result.invitation_status === 'declined'
              ? 'declined'
              : 'pending',
        submittedAt: result.submitted_at ?? null,
      };
      return { status: 'ok', invitation };
    },

    async submitRsvp(token, submission) {
      const { data, error } = await db.rpc('submit_rsvp', {
        p_token: token,
        p_answer: submission.answer,
        p_guest_names: submission.guests.map((g) => g.firstName),
        p_meal_choice: submission.details?.mealChoice ?? 'classic',
        p_allergies: submission.details?.allergies ?? '',
        p_mobility: submission.details?.mobilityAssistance ?? false,
        p_note: submission.details?.note ?? '',
        p_idempotency_key: submission.idempotencyKey,
      });
      if (error || data?.status !== 'ok') {
        throw new Error('RSVP submission failed');
      }
      // Return a resolved view (the confirmation page re-resolves anyway).
      const resolved = await this.resolveInvitation(token);
      if (resolved.status === 'ok') return resolved.invitation;
      throw new Error('RSVP submission failed');
    },
  };
}
