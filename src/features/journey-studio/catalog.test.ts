import { describe, expect, it } from 'vitest';
import { journeyChapters } from '@/content/fixtures/journey';
import { journeyStudioItems } from './catalog';

describe('journey studio catalog', () => {
  it('keeps story chapters before practical public destinations', () => {
    expect(journeyStudioItems.map((item) => item.label)).toEqual([
      'Wonder',
      'Courage',
      'Curiosity',
      'Celebration',
      'Possibility',
      'Schedule',
      'Venue',
      'RSVP',
      'Scan',
      'Privacy',
    ]);
  });

  it('derives chapter copy and thumbnail paths from the typed journey fixtures', () => {
    const storyItems = journeyStudioItems.slice(0, journeyChapters.length);

    expect(storyItems.map((item) => item.description)).toEqual(
      journeyChapters.map((chapter) => chapter.copy),
    );
    expect(storyItems.map((item) => item.thumbnail)).toEqual(
      journeyChapters.map((chapter) => chapter.art.webp),
    );
  });

  it('keeps every item public and ready for a scene preview', () => {
    for (const item of journeyStudioItems) {
      expect(item.id).toBeTruthy();
      expect(item.to).toMatch(/^\/(?!\/)/);
      expect(item.keywords.length).toBeGreaterThan(0);
      expect(item.variants).toContain(item.variant);
      expect(item.controls).toEqual(['speed', 'density', 'orbitScale']);
    }
  });
});
