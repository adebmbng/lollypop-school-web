import { eventFixture } from '@/content/fixtures/event';
import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import VenuePage from './VenuePage';

vi.mock('@/features/event/useEvent', () => ({
  useEvent: () => ({ event: eventFixture, error: null }),
}));

describe('VenuePage', () => {
  it('puts the readable arrival plan before the atmosphere', () => {
    renderWithProviders(
      <MemoryRouter>
        <VenuePage />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute('data-route-theme', 'event');
    expect(screen.getByRole('heading', { name: 'Find your way here' })).toBeInTheDocument();
    expect(screen.getByText(eventFixture.venueAddress)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open in maps' })).toHaveAttribute(
      'href',
      eventFixture.mapUrl,
    );
    expect(screen.getAllByRole('link', { name: 'Get directions' })).toHaveLength(2);
    expect(screen.getByRole('heading', { name: 'Arrival notes' })).toBeInTheDocument();
  });
});
