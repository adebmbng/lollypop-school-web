import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { eventFixture } from '@/content/fixtures/event';
import { renderWithProviders, screen } from '@/test/render';
import { InvitationRecovery } from './InvitationRecovery';

vi.mock('@/features/event/useEvent', () => ({
  useEvent: () => ({ event: eventFixture, error: null }),
}));

describe('InvitationRecovery', () => {
  it('uses the invitation keepsake shell for expired links', () => {
    renderWithProviders(
      <MemoryRouter>
        <InvitationRecovery status="expired" />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute(
      'data-route-theme',
      'invitation',
    );
    expect(
      screen.getByRole('heading', { name: 'This invitation has expired' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to the event' })).toHaveAttribute('href', '/');
  });
});
