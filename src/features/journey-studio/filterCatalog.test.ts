import { describe, expect, it } from 'vitest';
import { journeyStudioItems } from './catalog';
import { filterJourneyStudioItems } from './filterCatalog';

describe('filterJourneyStudioItems', () => {
  it('preserves catalog order for a blank query', () => {
    const result = filterJourneyStudioItems(journeyStudioItems, '   ', 'all');

    expect(result.map((item) => item.id)).toEqual(journeyStudioItems.map((item) => item.id));
  });

  it('matches labels, descriptions, and keywords case-insensitively', () => {
    expect(filterJourneyStudioItems(journeyStudioItems, 'WONDER', 'all').map((item) => item.id)).toEqual([
      'wonder',
    ]);
    expect(filterJourneyStudioItems(journeyStudioItems, 'curve', 'all').map((item) => item.id)).toEqual([
      'courage',
    ]);
    expect(filterJourneyStudioItems(journeyStudioItems, 'QR', 'all').map((item) => item.id)).toEqual([
      'scan',
    ]);
  });

  it('applies category filters without changing source order', () => {
    expect(filterJourneyStudioItems(journeyStudioItems, '', 'story').map((item) => item.id)).toEqual([
      'wonder',
      'courage',
      'curiosity',
      'celebration',
      'possibility',
    ]);
    expect(filterJourneyStudioItems(journeyStudioItems, '', 'plan').map((item) => item.id)).toEqual([
      'schedule',
      'venue',
      'rsvp',
    ]);
    expect(filterJourneyStudioItems(journeyStudioItems, '', 'guest').map((item) => item.id)).toEqual([
      'scan',
      'privacy',
    ]);
  });

  it('returns an empty list deterministically when nothing matches', () => {
    expect(filterJourneyStudioItems(journeyStudioItems, 'not-a-real-result', 'all')).toEqual([]);
    expect(filterJourneyStudioItems(journeyStudioItems, 'schedule', 'guest')).toEqual([]);
  });
});
