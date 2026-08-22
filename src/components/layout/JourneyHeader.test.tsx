import { renderWithProviders, screen } from '@/test/render';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { JourneyHeader } from './JourneyHeader';

function LocationProbe() {
  const { pathname, hash } = useLocation();
  return <output data-testid="location-probe">{`${pathname}${hash}`}</output>;
}

function renderHeader({ withLocationProbe = false }: { withLocationProbe?: boolean } = {}) {
  return renderWithProviders(
    <MemoryRouter initialEntries={['/']}>
      <JourneyHeader />
      {withLocationProbe ? <LocationProbe /> : null}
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
    expect(screen.getByRole('button', { name: /explore/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /explore/i })).toHaveTextContent('Ctrl/⌘K');
    expect(screen.getByRole('link', { name: 'RSVP' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Schedule' })).toBeInTheDocument();
  });

  it('opens Explore and returns focus to the trigger on Escape', async () => {
    const user = userEvent.setup();
    renderHeader();

    const trigger = screen.getByRole('button', { name: /explore/i });
    expect(screen.queryByRole('dialog', { name: /explore the journey/i })).not.toBeInTheDocument();

    await user.click(trigger);

    expect(screen.getByRole('dialog', { name: /explore the journey/i })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: /search the journey/i })).toBeInTheDocument();

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog', { name: /explore the journey/i })).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('returns focus to Explore after activating a same-page journey stop', async () => {
    const user = userEvent.setup();
    renderHeader({ withLocationProbe: true });

    const trigger = screen.getByRole('button', { name: /explore/i });
    await user.click(trigger);

    const input = screen.getByRole('textbox', { name: /search the journey/i });
    await user.type(input, 'wonder');
    await user.keyboard('{Enter}');

    expect(screen.queryByRole('dialog', { name: /explore the journey/i })).not.toBeInTheDocument();
    expect(screen.getByTestId('location-probe')).toHaveTextContent('/#chapter-wonder');
    expect(trigger).toHaveFocus();
  });
});

describe('JourneyHeader (mobile)', () => {
  it('collapses the nav, moves focus into the menu, and restores focus on Escape', async () => {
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
    expect(screen.getByRole('link', { name: 'Event' })).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Primary' })).not.toBeInTheDocument();
    expect(toggle).toHaveFocus();
  });
});
