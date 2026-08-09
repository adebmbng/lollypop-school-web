import { renderWithProviders, screen, userEvent } from '@/test/render';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App scaffold', () => {
  it('renders the heading', () => {
    renderWithProviders(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Get started');
  });

  it('increments the counter', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);
    await user.click(screen.getByRole('button', { name: /count is 0/i }));
    expect(screen.getByRole('button', { name: /count is 1/i })).toBeInTheDocument();
  });
});
