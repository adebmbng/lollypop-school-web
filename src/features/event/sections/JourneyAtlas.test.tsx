import { journeyChapters } from '@/content/fixtures/journey';
import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { JourneyAtlas } from './JourneyAtlas';

function renderJourneyAtlas() {
  return renderWithProviders(
    <MemoryRouter>
      <JourneyAtlas />
    </MemoryRouter>,
  );
}

describe('JourneyAtlas', () => {
  it('renders an indexed browse heading with five chapter cards and three practical cards', () => {
    renderJourneyAtlas();

    expect(screen.getByRole('heading', { name: 'Browse the journey atlas' })).toBeInTheDocument();
    expect(screen.getByText('01 / BEGIN')).toBeInTheDocument();
    expect(screen.getByText('05 / DREAM')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Schedule/i })).toHaveAttribute('href', '/schedule');
    expect(screen.getByRole('link', { name: /Venue/i })).toHaveAttribute('href', '/venue');
    expect(screen.getByRole('link', { name: /RSVP/i })).toHaveAttribute('href', '/rsvp');
  });

  it('links every chapter card to the stable long-form anchors with readable copy', () => {
    renderJourneyAtlas();

    journeyChapters.forEach((chapter) => {
      expect(screen.getByRole('link', { name: new RegExp(chapter.title, 'i') })).toHaveAttribute(
        'href',
        `#chapter-${chapter.key}`,
      );
      expect(screen.getByText(chapter.copy)).toBeInTheDocument();
    });

    expect(
      screen.getByText('See the full event rundown, key times, and what to expect next.'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Find where to go, arrival guidance, and practical directions for families.'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Reply, review guest details, and keep your place on the journey.'),
    ).toBeInTheDocument();
  });

  it('keeps chapter previews decorative or context-rich and lazy below the fold', () => {
    renderJourneyAtlas();

    const chapterImages = screen.getAllByRole('img');
    expect(chapterImages).toHaveLength(5);

    chapterImages.forEach((image, index) => {
      expect(image).toHaveAttribute('loading', 'lazy');
      expect(image).toHaveAttribute('decoding', 'async');
      expect(image).toHaveAttribute('alt', journeyChapters[index].art.alt);
    });
  });
});
