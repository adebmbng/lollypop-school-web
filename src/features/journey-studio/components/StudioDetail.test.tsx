import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { journeyStudioItems } from '../catalog';
import { StudioDetail } from './StudioDetail';
import type { StudioControlValues } from './StudioControls';

vi.mock('../three/JourneyThreeScene', () => ({
  JourneyThreeScene: ({ label }: { label: string }) => (
    <div data-testid="journey-three-scene" role="img" aria-label={label} />
  ),
}));

const item = journeyStudioItems[0];
const initialControls: StudioControlValues = { speed: 0.8, density: 1, orbitScale: 1 };

function renderDetail({ onResetControls = vi.fn() }: { onResetControls?: () => void } = {}) {
  return render(
    <MemoryRouter>
      <StudioDetail
        item={item}
        variant={item.variant}
        options={initialControls}
        onVariantChange={vi.fn()}
        onControlChange={vi.fn()}
        onResetControls={onResetControls}
      />
    </MemoryRouter>,
  );
}

describe('StudioDetail', () => {
  it('keeps readable scene copy alongside the live preview and variant picker', () => {
    renderDetail();

    expect(screen.getByRole('heading', { level: 2, name: item.label })).toBeInTheDocument();
    expect(screen.getByTestId('journey-three-scene')).toHaveAccessibleName(
      `${item.label} live Three.js preview`,
    );
    expect(screen.getByRole('button', { name: 'Curiosity (curiosity)' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('exposes controlled scene sliders and documentation tabs', () => {
    const reset = vi.fn();
    renderDetail({ onResetControls: reset });

    const speed = screen.getByRole('slider', { name: 'Motion speed' });
    expect(speed).toHaveValue('0.8');
    expect(screen.getByRole('slider', { name: 'Constellation density' })).toHaveValue('1');
    expect(screen.getByRole('slider', { name: 'Orbit scale' })).toHaveValue('1');

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(reset).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('tab', { name: 'Renderer notes' }));
    expect(screen.getByRole('heading', { name: 'A small scene, deliberately bounded' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Experience' }));
    fireEvent.keyDown(screen.getByRole('tab', { name: 'Experience' }), { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'Renderer notes' })).toHaveAttribute('aria-selected', 'true');
  });
});
