import { renderWithProviders, screen } from '@/test/render';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

// Keep the app-shell test deterministic even when a developer has local
// Supabase environment variables configured. The production repository
// selection remains unchanged; this test exercises the fixture adapter.
vi.mock('@/lib/api/supabase', () => ({
  createSupabaseClient: () => null,
}));

// The App under test lazy-loads routes; allow generous async wait under the
// parallel test runner.
const WAIT = { timeout: 5000 };

afterEach(() => {
  window.history.pushState({}, '', '/');
});

describe('App shell', () => {
  it('renders the journey identity with a single H1', async () => {
    renderWithProviders(<App />);
    expect(await screen.findByRole('heading', { level: 1 }, WAIT)).toHaveTextContent(
      'The Journey to Tomorrow',
    );
  }, 15000);

  it('exposes a skip link, main landmark, and primary nav', async () => {
    renderWithProviders(<App />);
    expect(screen.getByRole('link', { name: /skip to main content/i })).toBeInTheDocument();
    expect(await screen.findByRole('main', undefined, WAIT)).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
  });

  it('navigates to the schedule route and renders its lazy page', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);
    await user.click(await screen.findByRole('link', { name: 'Schedule' }, WAIT));
    expect(
      await screen.findByRole('heading', { level: 1, name: 'The day unfolds' }, WAIT),
    ).toBeInTheDocument();
  });

  it('opens Explore from keyboard shortcuts and uses it to navigate to Venue', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);

    await user.keyboard('{Control>}k{/Control}');
    expect(
      await screen.findByRole('dialog', { name: /explore the journey/i }, WAIT),
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');

    await user.keyboard('{Meta>}k{/Meta}');
    const input = await screen.findByRole('textbox', { name: /search the journey/i }, WAIT);
    await user.type(input, 'venue');
    await user.keyboard('{Enter}');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Find your way here' }, WAIT),
    ).toBeInTheDocument();
    expect(screen.queryByRole('dialog', { name: /explore the journey/i })).not.toBeInTheDocument();
  }, 15000);

  it('does not intercept slash while typing in the RSVP code input', async () => {
    window.history.pushState({}, '', '/rsvp');

    const user = userEvent.setup();
    renderWithProviders(<App />);

    const input = await screen.findByRole('textbox', { name: /invitation code/i }, WAIT);
    input.focus();

    await user.keyboard('/');

    expect(input).toHaveValue('/');
    expect(screen.queryByRole('dialog', { name: /explore the journey/i })).not.toBeInTheDocument();
  }, 15000);
});
