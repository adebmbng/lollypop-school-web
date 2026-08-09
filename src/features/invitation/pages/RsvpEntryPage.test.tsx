import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { renderWithProviders, screen } from '@/test/render';
import RsvpEntryPage from './RsvpEntryPage';

describe('RsvpEntryPage', () => {
  it('opens a valid invitation code', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <MemoryRouter initialEntries={['/rsvp']}>
        <Routes>
          <Route path="/rsvp" element={<RsvpEntryPage />} />
          <Route path="/i/:token" element={<p>Invitation opened</p>} />
        </Routes>
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText('Invitation code'), 'Ab12_cdefGhij_klmn');
    await user.click(screen.getByRole('button', { name: 'Open invitation' }));

    expect(await screen.findByText('Invitation opened')).toBeInTheDocument();
  });

  it('rejects a malformed code without navigating', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <MemoryRouter initialEntries={['/rsvp']}>
        <RsvpEntryPage />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText('Invitation code'), 'not-valid');
    await user.click(screen.getByRole('button', { name: 'Open invitation' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Enter the invitation code exactly');
  });
});
