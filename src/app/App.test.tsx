import { renderWithProviders, screen } from '@/test/render';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App shell', () => {
  it('renders the journey identity with a single H1', async () => {
    renderWithProviders(<App />);
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(
      'The Journey to Tomorrow',
    );
  });

  it('exposes a skip link, main landmark, and primary nav', async () => {
    renderWithProviders(<App />);
    expect(screen.getByRole('link', { name: /skip to main content/i })).toBeInTheDocument();
    expect(await screen.findByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
  });

  it('navigates to the schedule route and renders its lazy page', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);
    await user.click(await screen.findByRole('link', { name: 'Schedule' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Schedule' })).toBeInTheDocument();
  });
});
