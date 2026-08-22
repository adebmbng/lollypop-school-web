import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { journeyChapters } from '@/content/fixtures/journey';
import { journeyNavigation } from '@/content/navigation';
import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { JourneyAtlas } from './JourneyAtlas';

const ROOT = resolve(import.meta.dirname, '..', '..', '..', '..');

function renderJourneyAtlas() {
  return renderWithProviders(
    <MemoryRouter>
      <JourneyAtlas />
    </MemoryRouter>,
  );
}

function readAtlasStyles() {
  return readFileSync(resolve(ROOT, 'src/features/event/sections/JourneyAtlas.module.css'), 'utf8');
}

describe('JourneyAtlas', () => {
  it('renders an indexed browse heading with five chapter cards and three practical cards', () => {
    renderJourneyAtlas();

    const firstChapter = journeyNavigation.find((item) => item.id === 'wonder');
    const finalChapter = journeyNavigation.find((item) => item.id === 'possibility');
    const schedule = journeyNavigation.find((item) => item.id === 'schedule');
    const venue = journeyNavigation.find((item) => item.id === 'venue');
    const rsvp = journeyNavigation.find((item) => item.id === 'rsvp');

    expect(screen.getByRole('heading', { name: 'Browse the journey atlas' })).toBeInTheDocument();
    expect(screen.getByText(firstChapter?.atlasCode ?? '')).toBeInTheDocument();
    expect(screen.getByText(finalChapter?.atlasCode ?? '')).toBeInTheDocument();
    expect(screen.getByText(schedule?.atlasCode ?? '')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Schedule/i })).toHaveAttribute('href', '/schedule');
    expect(screen.getByRole('link', { name: /Venue/i })).toHaveAttribute('href', '/venue');
    expect(screen.getByRole('link', { name: /RSVP/i })).toHaveAttribute('href', '/rsvp');
    expect(screen.getByText(schedule?.atlasActionLabel ?? '')).toBeInTheDocument();
    expect(screen.getByText(venue?.atlasActionLabel ?? '')).toBeInTheDocument();
    expect(screen.getByText(rsvp?.atlasActionLabel ?? '')).toBeInTheDocument();
  });

  it('links every chapter card to the canonical long-form anchors with readable copy', () => {
    renderJourneyAtlas();

    journeyChapters.forEach((chapter) => {
      const item = journeyNavigation.find((entry) => entry.id === chapter.key);

      expect(screen.getByRole('link', { name: new RegExp(chapter.title, 'i') })).toHaveAttribute(
        'href',
        item?.to ?? '',
      );
      expect(screen.getByText(chapter.copy)).toBeInTheDocument();
    });

    expect(
      screen.getByText('See the full event rundown, key times, and what to expect next.'),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Find where to go, arrival guidance, and practical directions for families.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Reply, review guest details, and keep your place on the journey.'),
    ).toBeInTheDocument();
  });

  it('keeps chapter previews decorative or context-rich and lazy below the fold', () => {
    const { container } = renderJourneyAtlas();

    const chapterImages = [...container.querySelectorAll('img')];
    expect(chapterImages).toHaveLength(5);
    let meaningfulAltCount = 0;

    chapterImages.forEach((image, index) => {
      expect(image).toHaveAttribute('loading', 'lazy');
      expect(image).toHaveAttribute('decoding', 'async');
      const actualAlt = image.getAttribute('alt');
      expect([journeyChapters[index].art.alt, '']).toContain(actualAlt);
      if (actualAlt === journeyChapters[index].art.alt) {
        meaningfulAltCount += 1;
      }
    });

    expect(meaningfulAltCount).toBeGreaterThan(0);
  });

  it('defines a pressed card state in CSS without relying only on motion', () => {
    const styles = readAtlasStyles();

    expect(styles).toMatch(/\.card:active\s*\{/);
    expect(styles).toMatch(/\.card:active\s*\{[^}]*box-shadow:/s);
    expect(styles).toMatch(/\.card:active\s*\{[^}]*background:/s);
  });
});
