import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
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
  it('renders practical route cards without repeating the long-form chapter story', () => {
    const { container } = renderJourneyAtlas();

    const schedule = journeyNavigation.find((item) => item.id === 'schedule');
    const venue = journeyNavigation.find((item) => item.id === 'venue');
    const rsvp = journeyNavigation.find((item) => item.id === 'rsvp');

    expect(screen.getByRole('heading', { name: 'Plan the day at a glance' })).toBeInTheDocument();
    expect(screen.getByText(schedule?.atlasCode ?? '')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Schedule/i })).toHaveAttribute('href', '/schedule');
    expect(screen.getByRole('link', { name: /Venue/i })).toHaveAttribute('href', '/venue');
    expect(screen.getByRole('link', { name: /RSVP/i })).toHaveAttribute('href', '/rsvp');
    expect(screen.getByText(schedule?.atlasActionLabel ?? '')).toBeInTheDocument();
    expect(screen.getByText(venue?.atlasActionLabel ?? '')).toBeInTheDocument();
    expect(screen.getByText(rsvp?.atlasActionLabel ?? '')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'A tiny beginning' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'The dream ahead' })).not.toBeInTheDocument();
    expect(container.querySelectorAll('picture')).toHaveLength(0);
    expect(container.querySelectorAll('img')).toHaveLength(0);
  });

  it('links each practical card to its public route with readable copy', () => {
    renderJourneyAtlas();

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
    expect(screen.getAllByRole('link')).toHaveLength(3);
  });

  it('defines a pressed card state in CSS without relying only on motion', () => {
    const styles = readAtlasStyles();

    expect(styles).toMatch(/\.card:active\s*\{/);
    expect(styles).toMatch(/\.card:active\s*\{[^}]*box-shadow:/s);
    expect(styles).toMatch(/\.card:active\s*\{[^}]*background:/s);
  });
});
