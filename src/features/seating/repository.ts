import { seatsFixture, venueLayoutFixture } from './fixture';
import type { Seat, SeatHold, VenueLayout } from './schema';

export type HoldResult =
  | { status: 'ok'; hold: SeatHold }
  | { status: 'conflict'; conflicts: string[] }
  | { status: 'expired' };

export type ConfirmResult =
  { status: 'ok'; seatIds: string[] } | { status: 'conflict'; conflicts: string[] };

/** Repository boundary for seat inventory, holds, and confirmation. */
export interface SeatRepository {
  getLayout(): Promise<VenueLayout>;
  getSeats(): Promise<Seat[]>;
  /** Hold seats for a short window; authoritative in a real backend. */
  holdSeats(seatIds: string[], partyLabel: string): Promise<HoldResult>;
  /** Confirm a hold transactionally; authoritative in a real backend. */
  confirmSeats(hold: SeatHold): Promise<ConfirmResult>;
  releaseHold(hold: SeatHold): Promise<void>;
}

const HOLD_MS = 1000 * 60 * 5; // 5-minute hold window

// In-memory seat state for the development fixture.
let currentSeats: Seat[] = seatsFixture.map((s) => ({ ...s }));
let currentHold: SeatHold | null = null;

/** Reset the fixture's in-memory seating state (used in tests). */
export function resetFixtureSeating(): void {
  currentSeats = seatsFixture.map((s) => ({ ...s }));
  currentHold = null;
}

/**
 * Development repository backed by the fictional fixture. A real backend
 * replaces this with transactional holds and RLS-backed writes so double
 * booking is impossible at the DB level.
 */
export const fixtureSeatRepository: SeatRepository = {
  async getLayout() {
    return venueLayoutFixture;
  },
  async getSeats() {
    return currentSeats.map((s) => ({ ...s }));
  },
  async holdSeats(seatIds, partyLabel) {
    // Simulated: a real backend would acquire a DB-level hold with expiry.
    const conflicts = seatIds.filter((id) => {
      const seat = currentSeats.find((s) => s.id === id);
      return !seat || (seat.state !== 'available' && seat.state !== 'accessible');
    });
    if (conflicts.length > 0) return { status: 'conflict', conflicts };
    currentSeats = currentSeats.map((s) =>
      seatIds.includes(s.id) ? { ...s, state: 'held' as const } : s,
    );
    currentHold = {
      holdId: `hold-${Date.now()}`,
      seatId: seatIds.join(','),
      expiresAt: new Date(Date.now() + HOLD_MS).toISOString(),
      partyLabel,
    };
    return { status: 'ok', hold: currentHold };
  },
  async confirmSeats(hold) {
    const seatIds = hold.seatId.split(',');
    const conflicts = seatIds.filter((id) => {
      const seat = currentSeats.find((s) => s.id === id);
      return !seat || seat.state !== 'held';
    });
    if (conflicts.length > 0) return { status: 'conflict', conflicts };
    currentSeats = currentSeats.map((s) =>
      seatIds.includes(s.id) ? { ...s, state: 'occupied' as const } : s,
    );
    currentHold = null;
    return { status: 'ok', seatIds };
  },
  async releaseHold() {
    if (!currentHold) return;
    const seatIds = currentHold.seatId.split(',');
    currentSeats = currentSeats.map((s) =>
      seatIds.includes(s.id) && s.state === 'held' ? { ...s, state: 'available' as const } : s,
    );
    currentHold = null;
  },
};
