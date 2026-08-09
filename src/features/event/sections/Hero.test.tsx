import { eventFixture } from '@/content/fixtures/event';
import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Hero } from './Hero';

function renderHero() {
  return renderWithProviders(
    <MemoryRouter>
      <Hero event={eventFixture} />
    </MemoryRouter>,
  );
}

describe('Hero', () => {
  it('shows the event identity, headline, and key logistics', () => {
    renderHero();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('The Journey to Tomorrow');
    expect(screen.getByText('Friday, June 12, 2026')).toBeInTheDocument();
    expect(screen.getByText('2:00 PM – 4:00 PM EDT')).toBeInTheDocument();
    expect(screen.getByText('Meadow Hill Community Hall')).toBeInTheDocument();
  });

  it('offers RSVP and schedule actions', () => {
    renderHero();
    expect(screen.getByRole('link', { name: 'Reserve your place' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View schedule' })).toBeInTheDocument();
  });
});
