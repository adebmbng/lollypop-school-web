import { renderWithProviders, screen } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import PrivacyPage from './PrivacyPage';

describe('PrivacyPage', () => {
  it('explains token, camera, and data boundaries in plain language', () => {
    renderWithProviders(
      <MemoryRouter>
        <PrivacyPage />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('guest-page-frame')).toHaveAttribute('data-route-theme', 'trust');
    expect(screen.getByRole('heading', { name: 'Your privacy, plainly' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'QR and token access' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Camera stays local' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'What we never collect' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Accessibility commitments' })).toHaveAttribute(
      'href',
      '/accessibility',
    );
  });
});
