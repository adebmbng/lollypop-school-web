import { eventFixture } from '@/content/fixtures/event';
import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { Hero } from './Hero';

vi.mock('@/lib/three/capabilities', () => ({
  shouldUseJourneyScene: () => false,
}));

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
    expect(screen.getByText('Lollypop Preschool Bandung')).toBeInTheDocument();
  });

  it('offers RSVP and schedule actions', () => {
    renderHero();
    expect(screen.getByRole('link', { name: 'Reserve your place' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View schedule' })).toBeInTheDocument();
  });

  it('offers a storybook seal and a cue into the journey', () => {
    renderHero();
    expect(screen.getByText('A story in five turns')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Begin the journey' })).toHaveAttribute(
      'href',
      '#journey-heading',
    );
  });

  it('loads the enhanced scene layers as decorative, non-content art', () => {
    const { container } = renderHero();
    expect(
      container.querySelector('img[src="/generated/ambient-sparkle-overlay-mobile.png"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('img[src="/generated/motion-cloud-cream.webp"]'),
    ).toBeInTheDocument();
    expect(container.querySelector('img[alt=""]')).toBeInTheDocument();
  });

  it('keeps the Three.js layer optional while preserving the static hero', async () => {
    renderHero();

    const scene = await screen.findByTestId('journey-three-scene');
    expect(scene).toHaveAttribute('role', 'img');
    expect(scene).toHaveAccessibleName('A softly moving constellation path');
    expect(scene).toHaveAttribute('data-journey-scene', 'static');
  });
});
