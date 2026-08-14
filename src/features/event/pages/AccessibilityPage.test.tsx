import { eventFixture } from '@/content/fixtures/event';
import { renderWithProviders, screen } from '@/test/render';
import { describe, expect, it, vi } from 'vitest';
import AccessibilityPage from './AccessibilityPage';

vi.mock('@/features/event/useEvent', () => ({
  useEvent: () => ({ event: eventFixture, error: null }),
}));

describe('AccessibilityPage', () => {
  it('makes the site and venue commitments easy to scan', () => {
    renderWithProviders(<AccessibilityPage />);

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute('data-route-theme', 'trust');
    expect(screen.getByRole('heading', { name: 'Welcoming everyone' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Camera-free path' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Motion and readability' })).toBeInTheDocument();
    expect(screen.getByText(eventFixture.accessibilitySummary)).toBeInTheDocument();
  });
});
