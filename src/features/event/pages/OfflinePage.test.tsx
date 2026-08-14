import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import OfflinePage from './OfflinePage';

describe('OfflinePage', () => {
  it('keeps the offline boundary lightweight and actionable', () => {
    renderWithProviders(
      <MemoryRouter>
        <OfflinePage />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute('data-route-theme', 'offline');
    expect(screen.getByRole('heading', { name: "You're offline" })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cached essentials' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to the event' })).toHaveAttribute('href', '/');
  });
});
