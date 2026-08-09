import { describe, expect, it } from 'vitest';
import { venueLayoutFixture, seatsFixture } from './fixture';
import { applySelection, isSelectable, recommendAdjacentSeats, sortSeats } from './seatingLogic';
import type { Seat } from './schema';

describe('isSelectable', () => {
  it('allows available and accessible seats', () => {
    expect(isSelectable({ state: 'available' } as Seat)).toBe(true);
    expect(isSelectable({ state: 'accessible' } as Seat)).toBe(true);
  });
  it('rejects held, occupied, reserved, selected', () => {
    for (const s of ['held', 'occupied', 'reserved', 'selected'] as const) {
      expect(isSelectable({ state: s } as Seat)).toBe(false);
    }
  });
});

describe('sortSeats', () => {
  it('orders by row then position', () => {
    const sorted = sortSeats(venueLayoutFixture, [
      { ...seatsFixture[40], row: 'E' },
      { ...seatsFixture[0], row: 'A' },
    ]);
    expect(sorted.map((s) => s.row)).toEqual(['A', 'E']);
  });
});

describe('recommendAdjacentSeats', () => {
  it('finds contiguous seats in a row', () => {
    const recs = recommendAdjacentSeats(venueLayoutFixture, seatsFixture, 2);
    expect(recs.length).toBe(2);
    expect(recs[1].position).toBe(recs[0].position + 1);
  });

  it('returns empty when no contiguous seats exist', () => {
    const sparse: Seat[] = [
      { ...seatsFixture[0], state: 'available', position: 0 },
      { ...seatsFixture[1], state: 'occupied', position: 1 },
      { ...seatsFixture[2], state: 'occupied', position: 2 },
    ];
    expect(recommendAdjacentSeats(venueLayoutFixture, sparse, 2)).toEqual([]);
  });

  it('prefers accessible seats when requested', () => {
    // A8 is accessible (A1 is occupied in the fixture); a single accessible
    // seat is returned.
    const recs = recommendAdjacentSeats(venueLayoutFixture, seatsFixture, 1, true);
    expect(recs.length).toBe(1);
    expect(recs[0].accessible).toBe(true);
  });
});

describe('applySelection', () => {
  it('selects available seats and rejects held ones', () => {
    const seats: Seat[] = [
      { ...seatsFixture[0], id: 'A2', state: 'available' },
      { ...seatsFixture[1], id: 'A3', state: 'held' },
    ];
    const { accepted, rejected } = applySelection(seats, ['A2', 'A3'], ['A3']);
    expect(accepted).toEqual(['A2']);
    expect(rejected).toEqual(['A3']);
  });
});
