import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { profileFixture, profileTimelineFixture } from '@/content/fixtures/profile';
import { renderWithProviders, screen } from '@/test/render';
import GraduateProfilePage from './GraduateProfilePage';

vi.mock('@/lib/api/repositories', () => ({
  profileRepository: {
    resolveProfile: vi.fn().mockResolvedValue({
      status: 'ok',
      profile: profileFixture,
      timeline: {
        stages: [...profileTimelineFixture.stages, ...profileTimelineFixture.stages],
      },
    }),
  },
}));

describe('GraduateProfilePage', () => {
  it('presents a consented story inside the profile keepsake shell', async () => {
    renderWithProviders(
      <MemoryRouter initialEntries={['/g/Ab12_cdefGhij_klmn']}>
        <Routes>
          <Route path="/g/:profileToken" element={<GraduateProfilePage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByTestId('guest-page-frame')).toHaveAttribute(
      'data-route-theme',
      'profile',
    );
    expect(await screen.findByRole('heading', { name: 'Maya' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'A small story, beautifully kept' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /privacy-safe illustration for Maya/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'A dream for tomorrow' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Their journey' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Your privacy comes first' })).toBeInTheDocument();
    expect(screen.getByRole('list').querySelectorAll('li')).toHaveLength(4);
  });
});
