import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import JourneyStudioPage from './JourneyStudioPage';

vi.mock('../three/JourneyThreeScene', () => ({
  JourneyThreeScene: ({ label }: { label: string }) => (
    <div data-testid="journey-three-scene" role="img" aria-label={label} />
  ),
}));

function renderPage() {
  return render(
    <MemoryRouter>
      <JourneyStudioPage />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

describe('JourneyStudioPage', () => {
  it('renders the dense browse shell, live preview, and controls', () => {
    renderPage();

    expect(screen.getByRole('heading', { name: 'Browse the journey in motion' })).toBeInTheDocument();
    expect(screen.getAllByText('Journey Studio').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByTestId('journey-three-scene')).toHaveAccessibleName(
      /Wonder live Three\.js preview/,
    );
    expect(screen.getByRole('slider', { name: 'Motion speed' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Accessibility' })).toBeInTheDocument();
  });

  it('filters the browse grid while keeping the selected detail available', () => {
    renderPage();

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search Studio scenes' }), {
      target: { value: 'schedule' },
    });

    expect(document.querySelector('[data-studio-card="schedule"]')).toBeInTheDocument();
    expect(document.querySelector('[data-studio-card="wonder"]')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Wonder' })).toBeInTheDocument();
  });

  it('opens the command palette and selects a public scene by keyboard search', () => {
    renderPage();

    fireEvent.click(screen.getByTestId('studio-search-trigger'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    const input = screen.getByRole('searchbox', { name: 'Search scenes and tools' });
    fireEvent.change(input, { target: { value: 'QR' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Scan' })).toBeInTheDocument();
  });

  it('cycles the persisted Studio palette', () => {
    renderPage();

    const studio = screen.getByTestId('journey-studio');
    expect(studio).toHaveAttribute('data-studio-palette', 'night');

    fireEvent.click(screen.getByRole('button', { name: 'Night' }));

    expect(studio).toHaveAttribute('data-studio-palette', 'paper');
    expect(window.localStorage.getItem('lollypop:journey-studio:palette')).toBe('paper');
  });
});
