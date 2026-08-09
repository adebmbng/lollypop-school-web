import { beforeEach, describe, expect, it } from 'vitest';
import { fixtureSeatRepository, resetFixtureSeating } from './repository';
import type { SeatHold } from './schema';

describe('fixtureSeatRepository', () => {
  beforeEach(() => resetFixtureSeating());

  it('holds available seats and marks them held', async () => {
    const res = await fixtureSeatRepository.holdSeats(['A2', 'A3'], 'The Nguyen family');
    expect(res.status).toBe('ok');
    const seats = await fixtureSeatRepository.getSeats();
    expect(seats.find((s) => s.id === 'A2')?.state).toBe('held');
  });

  it('reports conflicts for already-held/occupied seats', async () => {
    await fixtureSeatRepository.holdSeats(['A2'], 'Family X');
    const res = await fixtureSeatRepository.holdSeats(['A2', 'A4'], 'Family Y');
    expect(res.status).toBe('conflict');
    if (res.status === 'conflict') expect(res.conflicts).toContain('A2');
  });

  it('confirms a held seat to occupied', async () => {
    const hold = (await fixtureSeatRepository.holdSeats(['A2'], 'Family')) as {
      status: 'ok';
      hold: SeatHold;
    };
    const res = await fixtureSeatRepository.confirmSeats(hold.hold);
    expect(res.status).toBe('ok');
    const seats = await fixtureSeatRepository.getSeats();
    expect(seats.find((s) => s.id === 'A2')?.state).toBe('occupied');
  });

  it('releases a hold back to available', async () => {
    const hold = (await fixtureSeatRepository.holdSeats(['A2'], 'Family')) as {
      status: 'ok';
      hold: SeatHold;
    };
    await fixtureSeatRepository.releaseHold(hold.hold);
    const seats = await fixtureSeatRepository.getSeats();
    expect(seats.find((s) => s.id === 'A2')?.state).toBe('available');
  });
});
