import { journeyNavigation } from '@/content/navigation';
import { describe, expect, it } from 'vitest';
import { filterJourneyNavigation } from './filterJourneyNavigation';

describe('filterJourneyNavigation', () => {
  it('returns all items for a blank query', () => {
    expect(filterJourneyNavigation(journeyNavigation, '   ')).toEqual(journeyNavigation);
  });

  it('matches a practical route by literal label without changing source order', () => {
    const result = filterJourneyNavigation(journeyNavigation, 'Venue');

    expect(result.map((item) => item.id)).toEqual(['venue']);
  });

  it('matches by keyword text', () => {
    const result = filterJourneyNavigation(journeyNavigation, 'calendar');

    expect(result.map((item) => item.id)).toEqual(['schedule']);
  });

  it('matches by description text', () => {
    const result = filterJourneyNavigation(journeyNavigation, 'disappears');

    expect(result.map((item) => item.id)).toEqual(['offline']);
  });

  it('matches case-insensitively', () => {
    const result = filterJourneyNavigation(journeyNavigation, 'PRIVACY');

    expect(result.map((item) => item.id)).toEqual(['privacy']);
  });

  it('returns no results when nothing matches', () => {
    expect(filterJourneyNavigation(journeyNavigation, 'zeppelin')).toEqual([]);
  });
});
