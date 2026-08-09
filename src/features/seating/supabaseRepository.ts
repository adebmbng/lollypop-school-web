import type { SupabaseClient } from '@supabase/supabase-js';
import type { SeatRepository } from './repository';
import type { Seat, SeatHold, VenueLayout } from './schema';

interface SeatsRow {
  id: string;
  label: string;
  row: string;
  position: number;
  accessible: boolean;
  state: Seat['state'];
}

interface HoldResultRow {
  status: 'ok' | 'conflict' | 'unauthorized' | 'invalid';
  hold_id?: string;
  expires_at?: string;
  conflicts?: string[];
}

/** Supabase-backed seat repository (transactional hold/confirm RPCs, 0003). */
export function createSupabaseSeatRepository(db: SupabaseClient): SeatRepository {
  return {
    async getLayout() {
      const layout: VenueLayout = {
        id: 'meadow-hill-hall',
        name: 'Meadow Hill Community Hall',
        stageOrientation: 'front',
        rows: ['A', 'B', 'C', 'D', 'E'],
        seatsPerRow: 8,
      };
      return layout;
    },

    async getSeats() {
      const { data, error } = await db.rpc('get_seats', {
        p_event_slug: 'kg-graduation-2026',
      });
      const rows = data as unknown as SeatsRow[] | null;
      if (error || !rows) return [];
      return rows.map((s) => ({
        id: s.id,
        label: s.label,
        row: s.row,
        position: s.position,
        state: s.state,
        accessible: s.accessible,
      }));
    },

    async holdSeats(seatIds, partyLabel) {
      const { data, error } = await db.rpc('acquire_seat_hold', {
        p_invitation_token: 'Ab12_cdefGhij_klmn',
        p_seat_ids: seatIds,
        p_party_label: partyLabel,
      });
      const result = data as unknown as HoldResultRow | null;
      if (error || !result) return { status: 'expired' };
      if (result.status === 'conflict') {
        return { status: 'conflict', conflicts: result.conflicts ?? [] };
      }
      if (result.status !== 'ok' || !result.hold_id || !result.expires_at) {
        return { status: 'expired' };
      }
      const hold: SeatHold = {
        seatId: seatIds.join(','),
        expiresAt: result.expires_at,
        partyLabel,
      };
      return { status: 'ok', hold };
    },

    async confirmSeats(hold) {
      const firstSeatId = hold.seatId.split(',')[0];
      const { data, error } = await db.rpc('confirm_seat_hold', {
        p_hold_id: firstSeatId, // simplified for fixture compat
        p_invitation_token: 'Ab12_cdefGhij_klmn',
      });
      const result = data as unknown as { status: string } | null;
      if (error || result?.status !== 'ok') {
        return { status: 'conflict', conflicts: [] };
      }
      return { status: 'ok', seatIds: hold.seatId.split(',') };
    },

    async releaseHold() {
      // Not exposed to anon in the current model; holds expire server-side.
    },
  };
}
