import { renderWithProviders, screen } from '@/test/render';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App shell', () => {
  it('renders the journey identity with a single H1', () => {
    renderWithProviders(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('The Journey to Tomorrow');
  });

  it('exposes a skip link and main landmark', () => {
    renderWithProviders(<App />);
    expect(screen.getByRole('link', { name: /skip to main content/i })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
