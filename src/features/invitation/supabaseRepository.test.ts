import type { SupabaseClient } from '@supabase/supabase-js';
import { describe, expect, it, vi } from 'vitest';
import { createSupabaseInvitationRepository } from './supabaseRepository';

describe('supabase invitation repository', () => {
  it('projects authorized greeting names into RSVP guest options', async () => {
    const rpc = vi.fn().mockResolvedValue({
      data: {
        status: 'ok',
        household_label: 'The Nguyen family',
        greeting_names: ['Maya', 'Leo'],
        rsvp_deadline: '2026-06-01T23:59:59-04:00',
        max_guests: 4,
        invitation_status: 'pending',
        submitted_at: null,
      },
      error: null,
    });
    const db = { rpc } as unknown as SupabaseClient;

    const result =
      await createSupabaseInvitationRepository(db).resolveInvitation('Ab12_cdefGhij_klmn');

    expect(result.status).toBe('ok');
    if (result.status === 'ok') {
      expect(result.invitation.guests).toEqual([
        { id: 'guest-1', firstName: 'Maya', confirmed: false },
        { id: 'guest-2', firstName: 'Leo', confirmed: false },
      ]);
    }
    expect(rpc).toHaveBeenCalledWith('resolve_invitation', {
      p_token: 'Ab12_cdefGhij_klmn',
    });
  });
});
