import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders, screen } from '@/test/render';
import ScannerPage from './ScannerPage';

const TOKEN = 'Ab12_cdefGhij_klmn';

function renderScanner() {
  return renderWithProviders(
    <MemoryRouter initialEntries={['/scan']}>
      <Routes>
        <Route path="/scan" element={<ScannerPage />} />
        <Route path="/g/:profileToken" element={<p>Profile route</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('ScannerPage', () => {
  beforeEach(() => {
    vi.stubGlobal('navigator', {
      ...navigator,
      mediaDevices: {
        getUserMedia: vi.fn(),
      },
    });
  });

  it('keeps manual entry equal and does not request camera access on mount', () => {
    renderScanner();

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute('data-route-theme', 'trust');
    expect(screen.getByText('PROFILE / 00')).toBeVisible();
    expect(screen.getByText('QR scanner')).toBeVisible();
    expect(screen.getByRole('heading', { name: "Open a graduate's story" })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Enter the code manually' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Use camera' })).toBeInTheDocument();
    expect(
      screen.getByText('A valid private code is the next step; camera access is optional.'),
    ).toBeVisible();
    expect(screen.queryByRole('link', { name: 'Enter the code manually' })).not.toBeInTheDocument();
    expect(navigator.mediaDevices.getUserMedia).not.toHaveBeenCalled();
  });

  it('opens a valid manual code without camera permission', async () => {
    const user = userEvent.setup();
    renderScanner();

    await user.type(screen.getByLabelText('Profile code'), TOKEN);
    await user.click(screen.getByRole('button', { name: 'Open story' }));

    expect(await screen.findByText('Profile route')).toBeInTheDocument();
    expect(navigator.mediaDevices.getUserMedia).not.toHaveBeenCalled();
  });

  it('explains camera denial and leaves manual entry available', async () => {
    const user = userEvent.setup();
    vi.mocked(navigator.mediaDevices.getUserMedia).mockRejectedValueOnce(new Error('denied'));
    renderScanner();

    await user.click(screen.getByRole('button', { name: 'Use camera' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Camera access is unavailable. You can still enter the code manually.',
    );
    expect(screen.getByRole('button', { name: 'Open story' })).toBeInTheDocument();
  });
});
