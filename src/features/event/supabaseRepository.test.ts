import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.stubEnv('VITE_SUPABASE_URL', 'https://example.supabase.co');
vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'sb_publishable_test');
vi.stubEnv('VITE_DEFAULT_EVENT_SLUG', 'kg-graduation-2026');

const ROW = {
  slug: 'kg-graduation-2026',
  name: 'The Journey to Tomorrow',
  theme_title: 'The Journey to Tomorrow',
  description: 'An evening celebrating our kindergarten graduates.',
  start_at: '2026-06-12T18:00:00+00:00',
  end_at: '2026-06-12T20:00:00+00:00',
  timezone: 'America/New_York',
  venue_name: 'Lollypop Preschool Bandung',
  venue_address: 'Jl. Cipaganti No. 47, Pasteur, Sukajadi, Kota Bandung, Jawa Barat, Indonesia',
  map_url:
    'https://www.google.com/maps/search/?api=1&query=Lollypop+Preschool+Bandung%2C+Jl.+Cipaganti+No.+47%2C+Bandung%2C+Jawa+Barat',
};

describe('event offline cache', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('falls back to the cached event when the network fails', async () => {
    // Prime the cache.
    const { createSupabaseEventRepository } = await import('./supabaseRepository');
    const repo = createSupabaseEventRepository();

    const okFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [ROW],
    });
    vi.stubGlobal('fetch', okFetch);
    await repo.getCurrentEvent();
    expect(okFetch).toHaveBeenCalledTimes(1);

    // Now the network fails; the cache should serve the event.
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const offlineEvent = await repo.getCurrentEvent();
    expect(offlineEvent.slug).toBe('kg-graduation-2026');
    expect(offlineEvent.venueName).toBe('Lollypop Preschool Bandung');
  });

  it('throws when offline and no cache exists', async () => {
    const { createSupabaseEventRepository } = await import('./supabaseRepository');
    const repo = createSupabaseEventRepository();
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    await expect(repo.getCurrentEvent()).rejects.toThrow();
  });
});
