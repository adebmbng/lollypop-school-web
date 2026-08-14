import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { invitationFixture } from '@/content/fixtures/invitation';
import { seatsFixture, venueLayoutFixture } from '../fixture';
import { renderWithProviders, screen } from '@/test/render';
import SeatsPage from './SeatsPage';

vi.mock('@/features/invitation/useInvitation', () => ({
  useInvitation: () => ({
    status: 'loaded',
    token: 'Ab12_cdefGhij_klmn',
    invitation: { ...invitationFixture, status: 'accepted' },
  }),
}));

vi.mock('../useSeats', () => ({
  useSeats: () => ({
    layout: venueLayoutFixture,
    seats: seatsFixture,
    loading: false,
    error: null,
  }),
}));

describe('SeatsPage', () => {
  it('presents an illustrated map with an equivalent accessible seat list', () => {
    renderWithProviders(
      <MemoryRouter initialEntries={['/i/Ab12_cdefGhij_klmn/seats']}>
        <Routes>
          <Route path="/i/:invitationToken/seats" element={<SeatsPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute('data-route-theme', 'seating');
    expect(screen.getByRole('heading', { name: 'Lollypop Preschool Bandung' })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Seat map' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Seat list' })).toBeInTheDocument();
    expect(screen.getByLabelText('Seat legend')).toHaveTextContent('Available');
    expect(screen.getByLabelText('Only show accessible seats')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Organizer, please choose for us' }),
    ).toBeInTheDocument();
  });
});
