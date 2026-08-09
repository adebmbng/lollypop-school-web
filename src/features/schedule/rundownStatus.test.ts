import { rundownFixture } from '@/content/fixtures/rundown';
import { describe, expect, it } from 'vitest';
import { classifyRundownItem, currentItem, nextItem, sortedRundown } from './rundownStatus';

const doors = rundownFixture[0]; // 13:30–14:00
const ceremony = rundownFixture[1]; // 14:00–14:45

describe('classifyRundownItem', () => {
  it('labels before, during, and after an item', () => {
    expect(classifyRundownItem(ceremony, new Date('2026-06-12T13:59:59-04:00'))).toBe('upcoming');
    expect(classifyRundownItem(ceremony, new Date('2026-06-12T14:00:00-04:00'))).toBe('current');
    expect(classifyRundownItem(ceremony, new Date('2026-06-12T14:44:59-04:00'))).toBe('current');
    expect(classifyRundownItem(ceremony, new Date('2026-06-12T14:45:00-04:00'))).toBe('completed');
  });
});

describe('currentItem and nextItem', () => {
  it('finds the current and next items at a boundary', () => {
    const now = new Date('2026-06-12T14:15:00-04:00');
    expect(currentItem({ items: rundownFixture, now })?.id).toBe('ceremony');
    expect(nextItem({ items: rundownFixture, now })?.id).toBe('class-photos');
  });

  it('reports no current item before doors open and none next after farewell', () => {
    const early = new Date('2026-06-12T13:00:00-04:00');
    expect(currentItem({ items: rundownFixture, now: early })).toBeNull();
    expect(nextItem({ items: rundownFixture, now: early })?.id).toBe('doors');

    const late = new Date('2026-06-12T16:05:00-04:00');
    expect(currentItem({ items: rundownFixture, now: late })).toBeNull();
    expect(nextItem({ items: rundownFixture, now: late })).toBeNull();
  });

  it('sorts items by start time', () => {
    const sorted = sortedRundown(rundownFixture);
    expect(sorted[0].id).toBe('doors');
    expect(sorted[sorted.length - 1].id).toBe('farewell');
  });

  it('doors-open is the current item at 13:30', () => {
    const atDoors = new Date('2026-06-12T13:30:00-04:00');
    expect(classifyRundownItem(doors, atDoors)).toBe('current');
  });
});
