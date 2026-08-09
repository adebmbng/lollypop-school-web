import { renderWithProviders } from '@/test/render';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { RouteFocusManager } from './route-focus';

function renderAt(path: string) {
  renderWithProviders(
    <MemoryRouter initialEntries={[path]}>
      <RouteFocusManager />
    </MemoryRouter>,
  );
}

function robotsMeta() {
  return document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
}

describe('RouteFocusManager robots meta', () => {
  it('allows indexing on public routes', () => {
    renderAt('/');
    expect(robotsMeta()?.getAttribute('content')).toBe('index, follow');
  });

  it('noindexes token-gated and organizer routes', () => {
    renderAt('/g/profile-token');
    expect(robotsMeta()?.getAttribute('content')).toBe('noindex, nofollow');

    renderAt('/i/invitation-token');
    expect(robotsMeta()?.getAttribute('content')).toBe('noindex, nofollow');

    renderAt('/admin');
    expect(robotsMeta()?.getAttribute('content')).toBe('noindex, nofollow');
  });
});
