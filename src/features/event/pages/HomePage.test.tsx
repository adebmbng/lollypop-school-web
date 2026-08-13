import { eventFixture } from '@/content/fixtures/event';
import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import HomePage from './HomePage';

vi.mock('../useEvent', () => ({
  useEvent: () => ({ event: eventFixture, error: null }),
}));

describe('HomePage', () => {
  it('composes the journey navigation and closing RSVP invitation', () => {
    renderWithProviders(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('navigation', { name: 'Journey chapters' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Your place on the journey' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open RSVP' })).toHaveAttribute('href', '/rsvp');
  });
});
