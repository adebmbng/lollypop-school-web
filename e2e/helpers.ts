import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createClient } from '@supabase/supabase-js';

const TOKEN_HASH = '374c220623021ff8e4cf90b4b30ed432aba9823c6eaa6d00603fb46477f27d9d';

function loadEnvLocal(): Record<string, string> {
  const out: Record<string, string> = {};
  try {
    for (const line of readFileSync(resolve(process.cwd(), '.env.local'), 'utf8').split('\n')) {
      const m = line.match(/^([A-Z_]+)=(.*)$/);
      if (m) out[m[1]] = m[2];
    }
  } catch {
    // no .env.local — remote backend not configured
  }
  return out;
}

/**
 * Resets the shared live-backend fixture state so RSVP-flow e2e tests are
 * isolated regardless of parallel worker ordering. Uses the service-role key
 * (test-only, from gitignored .env.local). No-ops when the backend isn't
 * configured (fixture-mode tests don't need it).
 */
export async function resetFixtureState(): Promise<void> {
  const env = loadEnvLocal();
  const url = env.SUPABASE_URL ?? process.env.SUPABASE_URL;
  const secret = env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !secret) return;

  const db = createClient(url, secret);
  // Reset the invitation to pending and its RSVP/guest rows to a clean state.
  await db
    .from('invitation')
    .update({ status: 'pending', submitted_at: null })
    .eq('invitation_token', TOKEN_HASH);
  await db
    .from('rsvp')
    .delete()
    .eq(
      'invitation_id',
      (await db.from('invitation').select('id').eq('invitation_token', TOKEN_HASH).single()).data
        ?.id ?? '',
    );
  // Reset the seeded seat states (delete + re-insert the fixture layout seats).
  const seats = await db.from('seat').select('id,layout_id');
  if (seats.data) {
    await db
      .from('seat')
      .delete()
      .in(
        'id',
        seats.data.map((s) => s.id),
      );
  }
  const layout = await db
    .from('venue_layout')
    .select('id')
    .eq(
      'event_id',
      (await db.from('event').select('id').eq('slug', 'kg-graduation-2026').single()).data?.id ??
        '',
    )
    .single();
  if (layout.data) {
    const rows = [
      { label: 'A1', row: 'A', position: 0, accessible: false, state: 'occupied' },
      { label: 'A2', row: 'A', position: 1, accessible: false, state: 'available' },
      { label: 'A7', row: 'A', position: 6, accessible: true, state: 'available' },
      { label: 'A8', row: 'A', position: 7, accessible: true, state: 'available' },
      { label: 'B1', row: 'B', position: 0, accessible: false, state: 'available' },
      { label: 'C4', row: 'C', position: 3, accessible: false, state: 'reserved' },
      { label: 'E8', row: 'E', position: 7, accessible: false, state: 'occupied' },
    ];
    await db.from('seat').insert(rows.map((r) => ({ layout_id: layout.data.id, ...r })));
  }
}
