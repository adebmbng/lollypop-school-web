import { eventFixture } from '@/content/fixtures/event';
import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import SchedulePage from './SchedulePage';

vi.mock('@/features/event/useEvent', () => ({
  useEvent: () => ({ event: eventFixture, error: null }),
}));

describe('SchedulePage', () => {
  it('frames the schedule as a story chapter with a semantic event timeline', () => {
    renderWithProviders(
      <MemoryRouter>
        <SchedulePage />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute('data-route-theme', 'event');
    expect(screen.getByRole('heading', { name: 'The day unfolds' })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Event schedule' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Open RSVP' })[0]).toHaveAttribute(
      'href',
      '/rsvp',
    );
    expect(screen.getAllByRole('link', { name: 'Getting here' })[0]).toHaveAttribute(
      'href',
      '/venue',
    );
  });
});
