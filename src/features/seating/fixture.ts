import type { Seat, VenueLayout } from './schema';

/** Fictional seat layout for the verified school location; not production inventory. */
export const venueLayoutFixture: VenueLayout = {
  id: 'lollypop-preschool-bandung',
  name: 'Lollypop Preschool Bandung',
  stageOrientation: 'front',
  rows: ['A', 'B', 'C', 'D', 'E'],
  seatsPerRow: 8,
};

function buildSeats(): Seat[] {
  const seats: Seat[] = [];
  for (const row of venueLayoutFixture.rows) {
    for (let pos = 0; pos < venueLayoutFixture.seatsPerRow; pos++) {
      const id = `${row}${pos + 1}`;
      seats.push({
        id,
        label: id,
        row,
        position: pos,
        state: 'available',
        accessible: row === 'A' && (pos === 0 || pos === 7),
      });
    }
  }
  // A few pre-occupied/reserved for realism.
  const byId = new Map(seats.map((s) => [s.id, s]));
  byId.get('A1')!.state = 'occupied';
  byId.get('C4')!.state = 'reserved';
  byId.get('E8')!.state = 'occupied';
  return [...byId.values()];
}

export const seatsFixture: Seat[] = buildSeats();
