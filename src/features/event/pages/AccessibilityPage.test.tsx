import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { eventFixture } from '@/content/fixtures/event';
import { renderWithProviders, screen } from '@/test/render';
import { describe, expect, it, vi } from 'vitest';
import AccessibilityPage from './AccessibilityPage';

vi.mock('@/features/event/useEvent', () => ({
  useEvent: () => ({ event: eventFixture, error: null }),
}));

describe('AccessibilityPage', () => {
  it('makes the site and venue commitments easy to scan', () => {
    renderWithProviders(
      <MemoryRouter initialEntries={['/accessibility']}>
        <Routes>
          <Route path="/accessibility" element={<AccessibilityPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute('data-route-theme', 'trust');
    expect(screen.getByText('TRUST / 02')).toBeVisible();
    expect(screen.getByText('Accessibility guide')).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Welcoming everyone' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Camera-free path' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Motion and readability' })).toBeInTheDocument();
    expect(screen.getByText(eventFixture.accessibilitySummary)).toBeInTheDocument();
  });

  it('uses SPA navigation for the venue handoff', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <MemoryRouter initialEntries={['/accessibility']}>
        <Routes>
          <Route path="/accessibility" element={<AccessibilityPage />} />
          <Route path="/venue" element={<p>Venue route reached</p>} />
        </Routes>
      </MemoryRouter>,
    );

    const handoff = screen.getByRole('link', { name: 'Check the venue plan' });
    expect(handoff).toHaveAttribute('href', '/venue');

    await user.click(handoff);

    expect(await screen.findByText('Venue route reached')).toBeInTheDocument();
  });
});
