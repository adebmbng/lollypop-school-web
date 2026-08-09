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
    expect(screen.getByText('Jumat, 12 Juni 2026')).toBeInTheDocument();
    expect(screen.getByText(/9.00 – 11.00/)).toBeInTheDocument();
    expect(screen.getByText('Rumah Tumbuh Aula (fictional)')).toBeInTheDocument();
  });

  it('offers RSVP and schedule actions', () => {
    renderHero();
    expect(screen.getByRole('link', { name: 'Reserve your place' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View schedule' })).toBeInTheDocument();
  });
});
