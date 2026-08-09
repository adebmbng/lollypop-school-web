import type { Seat, VenueLayout } from './schema';

/** A seat the user can currently select for a given party size. */
export function isSelectable(seat: Seat): boolean {
  return seat.state === 'available' || seat.state === 'accessible';
}

/** Sort seats by row then position for a stable, readable order. */
export function sortSeats(layout: VenueLayout, seats: Seat[]): Seat[] {
  const rowIndex = new Map(layout.rows.map((row, i) => [row, i]));
  return [...seats].sort((a, b) => {
    const ra = rowIndex.get(a.row) ?? 0;
    const rb = rowIndex.get(b.row) ?? 0;
    if (ra !== rb) return ra - rb;
    return a.position - b.position;
  });
}

/**
 * Recommend contiguous adjacent seats for a party of `count`, preferring the
 * accessible option when requested. Returns the best set, or [] if none.
 */
export function recommendAdjacentSeats(
  layout: VenueLayout,
  seats: Seat[],
  count: number,
  needAccessible = false,
): Seat[] {
  const ordered = sortSeats(layout, seats);
  // Group by row.
  const byRow = new Map<string, Seat[]>();
  for (const seat of ordered) {
    if (!isSelectable(seat)) continue;
    if (needAccessible && !seat.accessible) continue;
    const list = byRow.get(seat.row) ?? [];
    list.push(seat);
    byRow.set(seat.row, list);
  }

  let best: Seat[] = [];
  for (const list of byRow.values()) {
    // Sliding window over consecutive positions.
    for (let i = 0; i + count <= list.length; i++) {
      const window = list.slice(i, i + count);
      const contiguous = window.every(
        (s, j) => j === 0 || s.position === window[j - 1].position + 1,
      );
      if (contiguous) {
        const score = window.some((s) => s.accessible) ? 1 : 0;
        const candidate = { window, score };
        if (
          !best.length ||
          candidate.score > bestScore(best) ||
          window[0].position < best[0].position
        ) {
          best = window;
        }
      }
    }
  }
  return best;
}

function bestScore(seats: Seat[]): number {
  return seats.some((s) => s.accessible) ? 1 : 0;
}

/** Apply a local selection, rejecting seats that became unavailable. */
export function applySelection(
  seats: Seat[],
  selectedIds: string[],
  heldIds: string[],
): { updatedSeats: Seat[]; accepted: string[]; rejected: string[] } {
  const accepted: string[] = [];
  const rejected: string[] = [];
  const updatedSeats = seats.map((seat) => {
    if (!selectedIds.includes(seat.id)) return seat;
    const isHeld = heldIds.includes(seat.id);
    const selectable = isSelectable(seat) || seat.state === 'selected';
    if (!selectable || isHeld) {
      rejected.push(seat.id);
      return seat.state === 'selected' ? { ...seat, state: 'available' as const } : seat;
    }
    accepted.push(seat.id);
    return { ...seat, state: 'selected' as const };
  });
  return { updatedSeats, accepted, rejected };
}
