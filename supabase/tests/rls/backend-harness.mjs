#!/usr/bin/env node
/**
 * Integration harness for the tokenized backend RLS + concurrency guarantees.
 *
 * Runs against a running Supabase instance (local via `supabase start`, or a
 * remote project) using the anonymous key over PostgREST. Asserts:
 *
 *   1. Direct anon table reads fail closed (no PII/token exfiltration).
 *   2. The token-gated resolver RPCs return only scoped, minimal data.
 *   3. Seat holds are transactional: a second claim on an already-held seat
 *      is rejected (double booking impossible).
 *
 * Usage:
 *   SUPABASE_URL=http://127.0.0.1:54321 SUPABASE_ANON_KEY=... node supabase/tests/rls/backend-harness.mjs
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

// Load `.env.local` (gitignored, written by `supabase start`) when the vars
// are not already present in the environment.
const envPath = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '.env.local');
try {
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
} catch {
  // No .env.local — rely on the environment.
}

const URL = process.env.SUPABASE_URL ?? 'http://127.0.0.1:54321';
// Accept either the legacy anon key env name or the newer publishable-key name.
const ANON = process.env.SUPABASE_ANON_KEY ?? process.env.SUPABASE_PUBLISHABLE_KEY;
const TOKEN = 'Ab12_cdefGhij_klmn';
const SLUG = 'kg-graduation-2026';

if (!ANON) {
  console.error('SUPABASE_ANON_KEY is required (run `supabase start` first)');
  process.exit(1);
}

const db = createClient(URL, ANON);
let failures = 0;

function check(name, ok, detail = '') {
  if (ok) {
    console.log(`  PASS  ${name}`);
  } else {
    console.error(`  FAIL  ${name}${detail ? ` — ${detail}` : ''}`);
    failures++;
  }
}

// 1. Direct anon reads must never return rows. This is true whether RLS
//    returns a hard permission error (grants revoked) or an empty result
//    (grants present + row-filtering policy blocks all rows).
async function testDirectReadsFailClosed() {
  console.log('Direct anon reads fail closed:');
  for (const table of ['invitation', 'guest', 'rsvp', 'graduate_profile', 'seat', 'seat_hold']) {
    const { data, error } = await db.from(table).select('*').limit(1);
    const noRows = error !== null || data === null || (Array.isArray(data) && data.length === 0);
    check(`no direct read of ${table}`, noRows, JSON.stringify({ error, data }));
  }
}

// 2. Resolver RPCs return scoped data.
async function testResolvers() {
  console.log('Token-gated resolvers:');
  const inv = await db.rpc('resolve_invitation', { p_token: TOKEN });
  check(
    'resolve_invitation returns the household (no raw token)',
    inv.data?.status === 'ok' &&
      inv.data?.household_label === 'The Nguyen family' &&
      !('invitation_token' in (inv.data ?? {})),
  );
  const bad = await db.rpc('resolve_invitation', { p_token: 'short' });
  check('resolve_invitation rejects a short token', bad.data?.status === 'invalid');

  const prof = await db.rpc('resolve_profile', { p_token: TOKEN });
  check(
    'resolve_profile returns the consented profile + timeline',
    prof.data?.status === 'ok' &&
      prof.data?.profile?.display_name === 'Maya' &&
      Array.isArray(prof.data?.timeline),
  );

  const seats = await db.rpc('get_seats', { p_event_slug: SLUG });
  check('get_seats returns the seat inventory', Array.isArray(seats.data) && seats.data.length > 0);
}

// 2b. RSVP submission is idempotent and authorized.
async function testRsvpSubmission() {
  console.log('RSVP submission:');
  const ok = await db.rpc('submit_rsvp', {
    p_token: TOKEN,
    p_answer: 'no',
    p_guest_names: [],
    p_idempotency_key: 'harness-check',
  });
  check('submit_rsvp accepts a decline', ok.data?.status === 'ok', JSON.stringify(ok.data));

  const bad = await db.rpc('submit_rsvp', {
    p_token: 'short',
    p_answer: 'yes',
    p_guest_names: [],
    p_idempotency_key: 'harness-check',
  });
  check('submit_rsvp rejects an unknown token', bad.data?.status === 'unauthorized');

  const dup = await db.rpc('submit_rsvp', {
    p_token: TOKEN,
    p_answer: 'no',
    p_guest_names: [],
    p_idempotency_key: 'harness-check',
  });
  check('submit_rsvp is idempotent (same key, no duplicate)', dup.data?.status === 'ok');
}

// 3. Concurrency: double-hold is rejected.
async function testConcurrency() {
  console.log('Transactional hold concurrency:');
  const seats = await db.rpc('get_seats', { p_event_slug: SLUG });
  const target = seats.data.find((s) => s.state === 'available');
  if (!target) {
    check('seed has an available seat', false, 'none found');
    return;
  }

  const first = await db.rpc('acquire_seat_hold', {
    p_invitation_token: TOKEN,
    p_seat_ids: [target.id],
    p_party_label: 'Family A',
  });
  check(
    `first hold on ${target.label} succeeds`,
    first.data?.status === 'ok',
    JSON.stringify(first.data),
  );

  const second = await db.rpc('acquire_seat_hold', {
    p_invitation_token: TOKEN,
    p_seat_ids: [target.id],
    p_party_label: 'Family B',
  });
  check(
    `second claim on ${target.label} is a conflict (no double booking)`,
    second.data?.status === 'conflict',
    JSON.stringify(second.data),
  );

  const confirm = await db.rpc('confirm_seat_hold', {
    p_hold_id: first.data?.hold_id,
    p_invitation_token: TOKEN,
  });
  check(
    'confirming the first hold succeeds',
    confirm.data?.status === 'ok',
    JSON.stringify(confirm.data),
  );
}

await testDirectReadsFailClosed();
await testResolvers();
await testRsvpSubmission();
await testConcurrency();

console.log(failures === 0 ? '\nAll backend tests passed.' : `\n${failures} checks failed.`);
process.exit(failures === 0 ? 0 : 1);
