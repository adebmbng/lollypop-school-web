import { journeyChapters } from '@/content/fixtures/journey';
import { describe, expect, it } from 'vitest';
import { journeyNavigation, journeyNavGroups } from './navigation';

describe('journey navigation content', () => {
  it('defines the three navigation groups in order', () => {
    expect(journeyNavGroups.map((group) => group.id)).toEqual(['experience', 'plan', 'celebrate']);
  });

  it('gives every item a non-empty label, description, and destination', () => {
    for (const item of journeyNavigation) {
      expect(item.label.trim().length).toBeGreaterThan(0);
      expect(item.description.trim().length).toBeGreaterThan(0);
      expect(item.to.trim().length).toBeGreaterThan(0);
    }
  });

  it('includes an anchor for each journey chapter fixture', () => {
    expect(journeyNavigation.map((item) => item.to)).toEqual(
      expect.arrayContaining(journeyChapters.map((chapter) => `/#chapter-${chapter.key}`)),
    );
  });

  it('includes the practical journey destinations', () => {
    expect(journeyNavigation.map((item) => item.to)).toEqual(
      expect.arrayContaining([
        '/schedule',
        '/venue',
        '/rsvp',
        '/scan',
        '/privacy',
        '/accessibility',
        '/offline',
      ]),
    );
  });
});
