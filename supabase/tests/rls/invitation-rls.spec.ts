/**
 * RLS authorization tests for the tokenized backend.
 *
 * These run against a LIVE Supabase instance (local via `supabase start`, or a
 * remote project). They assert the anon key can only reach rows its token
 * authorizes and can never read invitation tokens, PII bulk, or guests outside
 * its household.
 *
 * The authoritative, repeatable suite is `npm run test:backend` (runs
 * `supabase/tests/rls/backend-harness.mjs` against the running instance).
 * The Playwright checks below are kept as a PostgREST-level contract smoke.
 */
import { expect, test } from '@playwright/test';

test('anon cannot list invitations or read raw tokens', async ({ request }) => {
  const res = await request.get('/rest/v1/invitation?select=invitation_token');
  // RLS returns a permission error (fails closed) because no table-level
  // anon select is granted; the sanctioned path is the resolver RPC.
  expect(res.status()).toBeGreaterThanOrEqual(400);
});

test('anon cannot read guests or profiles directly', async ({ request }) => {
  for (const table of ['guest', 'graduate_profile']) {
    const res = await request.get(`/rest/v1/${table}?select=*`);
    expect(res.status()).toBeGreaterThanOrEqual(400);
  }
});
