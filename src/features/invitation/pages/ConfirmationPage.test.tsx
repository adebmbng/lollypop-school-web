import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { eventFixture } from '@/content/fixtures/event';
import { invitationFixture } from '@/content/fixtures/invitation';
import { renderWithProviders, screen } from '@/test/render';
import ConfirmationPage from './ConfirmationPage';

vi.mock('@/features/event/useEvent', () => ({
  useEvent: () => ({ event: eventFixture, error: null }),
}));

vi.mock('../useInvitation', () => ({
  useInvitation: () => ({
    status: 'loaded',
    token: 'Ab12_cdefGhij_klmn',
    invitation: { ...invitationFixture, status: 'accepted' },
  }),
}));

describe('ConfirmationPage', () => {
  it('turns an authoritative accepted response into a keepsake with next actions', () => {
    renderWithProviders(
      <MemoryRouter initialEntries={['/i/Ab12_cdefGhij_klmn/confirmation']}>
        <Routes>
          <Route path="/i/:invitationToken/confirmation" element={<ConfirmationPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute(
      'data-route-theme',
      'invitation',
    );
    expect(screen.getByRole('heading', { name: 'See you there!' })).toBeInTheDocument();
    expect(screen.getByText(/Your response for The Nguyen family is saved/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Choose your seats' })).toHaveAttribute(
      'href',
      '/i/Ab12_cdefGhij_klmn/seats',
    );
    expect(screen.getByRole('button', { name: 'Add to calendar' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Get directions' })).toBeInTheDocument();
  });
});
