import { renderWithProviders, screen } from '@/test/render';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { JourneyHeader } from './JourneyHeader';

function renderHeader() {
  return renderWithProviders(
    <MemoryRouter initialEntries={['/']}>
      <JourneyHeader />
    </MemoryRouter>,
  );
}

function stubMobileViewport() {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    })),
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('JourneyHeader (desktop)', () => {
  it('renders the brand and primary navigation', () => {
    renderHeader();
    expect(screen.getByRole('link', { name: /the journey to tomorrow/i })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Schedule' })).toBeInTheDocument();
  });
});

describe('JourneyHeader (mobile)', () => {
  it('collapses the nav and exposes an accessible toggle', async () => {
    stubMobileViewport();
    const user = userEvent.setup();
    renderHeader();

    // Collapsed: toggle present, nav hidden from the a11y tree.
    const toggle = screen.getByRole('button', { name: 'Menu' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveAttribute('aria-controls', 'primary-nav');
    expect(screen.queryByRole('navigation', { name: 'Primary' })).not.toBeInTheDocument();

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Primary' })).not.toBeInTheDocument();
  });
});
