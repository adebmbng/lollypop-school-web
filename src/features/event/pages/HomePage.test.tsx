import { eventFixture } from '@/content/fixtures/event';
import { journeyChapters } from '@/content/fixtures/journey';
import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import HomePage from './HomePage';

vi.mock('../useEvent', () => ({
  useEvent: () => ({ event: eventFixture, error: null }),
}));

describe('HomePage', () => {
  it('keeps the chapter story singular while exposing practical route cards', () => {
    const { container } = renderWithProviders(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('navigation', { name: 'Journey chapters' })).toBeInTheDocument();
    const heroHeading = screen.getByRole('heading', { level: 1, name: 'The Journey to Tomorrow' });
    const atlasHeading = screen.getByRole('heading', { name: 'Plan the day at a glance' });
    const longformHeading = screen.getByRole('heading', { name: 'Five chapters, one path' });

    expect(heroHeading.compareDocumentPosition(atlasHeading)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(atlasHeading.compareDocumentPosition(longformHeading)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    const headingTexts = [...container.querySelectorAll('h3')].map(
      (heading) => heading.textContent,
    );
    journeyChapters.forEach((chapter) => {
      expect(headingTexts.filter((heading) => heading === chapter.title)).toHaveLength(1);
    });
    expect(screen.getByRole('heading', { name: 'Your place on the journey' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open RSVP' })).toHaveAttribute('href', '/rsvp');
  });
});
