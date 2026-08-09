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
  venue_name: 'Meadow Hill Community Hall',
  venue_address: '12 Orchard Lane, Maplewood',
  map_url: 'https://maps.google.com/?q=Meadow+Hill',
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
    expect(offlineEvent.venueName).toBe('Meadow Hill Community Hall');
  });

  it('throws when offline and no cache exists', async () => {
    const { createSupabaseEventRepository } = await import('./supabaseRepository');
    const repo = createSupabaseEventRepository();
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    await expect(repo.getCurrentEvent()).rejects.toThrow();
  });
});
