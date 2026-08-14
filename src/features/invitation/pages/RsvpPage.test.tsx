import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { invitationFixture } from '@/content/fixtures/invitation';
import { renderWithProviders, screen } from '@/test/render';
import RsvpPage from './RsvpPage';

vi.mock('../useInvitation', () => ({
  useInvitation: () => ({
    status: 'loaded',
    token: 'Ab12_cdefGhij_klmn',
    invitation: invitationFixture,
  }),
}));

describe('RsvpPage', () => {
  it('shows a private four-step journey and keeps Continue disabled until answered', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <MemoryRouter initialEntries={['/i/Ab12_cdefGhij_klmn/rsvp']}>
        <Routes>
          <Route path="/i/:invitationToken/rsvp" element={<RsvpPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute(
      'data-route-theme',
      'invitation',
    );
    expect(screen.getByRole('heading', { name: 'Your response' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'RSVP steps' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByRole('listitem', { name: 'Attending' })).toHaveAttribute(
      'aria-current',
      'step',
    );
    expect(screen.getByRole('button', { name: 'Continue' })).toBeDisabled();

    await user.click(screen.getByLabelText(/Yes, we/));
    expect(screen.getByRole('button', { name: 'Continue' })).toBeEnabled();
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    expect(screen.getByRole('listitem', { name: 'Guests' })).toHaveAttribute(
      'aria-current',
      'step',
    );
    expect(screen.getByRole('heading', { name: /who.*coming/i })).toBeInTheDocument();
  });

  it('keeps the review and submit action reachable after completing the response steps', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <MemoryRouter initialEntries={['/i/Ab12_cdefGhij_klmn/rsvp']}>
        <Routes>
          <Route path="/i/:invitationToken/rsvp" element={<RsvpPage />} />
          <Route path="/i/:invitationToken/confirmation" element={<p>Response saved</p>} />
        </Routes>
      </MemoryRouter>,
    );

    await user.click(screen.getByLabelText(/Yes, we/));
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await user.click(screen.getByLabelText('Maya'));
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    expect(screen.getByRole('listitem', { name: 'Review' })).toHaveAttribute(
      'aria-current',
      'step',
    );
    expect(screen.getByRole('heading', { name: 'Review your response' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Submit response' })).toBeInTheDocument();
  });
});
