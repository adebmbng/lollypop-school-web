import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { invitationFixture } from '@/content/fixtures/invitation';
import { eventFixture } from '@/content/fixtures/event';
import { renderWithProviders, screen } from '@/test/render';
import InvitationPage from './InvitationPage';

vi.mock('@/features/event/useEvent', () => ({
  useEvent: () => ({ event: eventFixture, error: null }),
}));

vi.mock('../useInvitation', () => ({
  useInvitation: () => ({
    status: 'loaded',
    token: 'Ab12_cdefGhij_klmn',
    invitation: invitationFixture,
  }),
}));

describe('InvitationPage', () => {
  it('presents a private envelope with explicit open and skip actions', () => {
    renderWithProviders(
      <MemoryRouter initialEntries={['/i/Ab12_cdefGhij_klmn']}>
        <Routes>
          <Route path="/i/:invitationToken" element={<InvitationPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute(
      'data-route-theme',
      'invitation',
    );
    expect(
      screen.getByRole('heading', { name: 'Something special is waiting' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open invitation' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Skip animation' })).toBeInTheDocument();
  });

  it('moves focus to the opened invitation and keeps the RSVP action private', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <MemoryRouter initialEntries={['/i/Ab12_cdefGhij_klmn']}>
        <Routes>
          <Route path="/i/:invitationToken" element={<InvitationPage />} />
          <Route path="/i/:invitationToken/rsvp" element={<p>RSVP route</p>} />
        </Routes>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: 'Skip animation' }));

    const heading = screen.getByRole('heading', { name: /Maya and Leo/ });
    expect(heading).toHaveFocus();
    expect(screen.getByRole('heading', { name: 'Your details stay private' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'RSVP now' })).toHaveAttribute(
      'href',
      '/i/Ab12_cdefGhij_klmn/rsvp',
    );
  });
});
