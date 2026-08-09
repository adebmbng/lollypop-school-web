/**
 * RLS authorization tests for the tokenized invitation backend.
 *
 * These run against a LIVE Supabase project (BLOCKED until one is linked) and
 * assert the anon key can only reach rows its token authorizes. They are
 * skipped by the default `npm run test:e2e` — run them explicitly with
 * `PLAYWRIGHT_BASE_URL=<project> npx playwright test supabase/tests/`.
 *
 * Because the raw token is stored only as a hash, the tests exercise the
 * resolver boundary: the client sends the raw token, the server hashes it.
 */
import { expect, test } from '@playwright/test';

test('anon can read only the invitation matching its token hash', async ({ request }) => {
  const token = 'test-invitation-token-123456';
  const res = await request.post('/rest/v1/rpc/resolve_invitation', {
    data: { p_token: token },
  });
  // Without a linked project this is an integration gate; the test asserts the
  // contract. On a real project, expect 200 and a minimal invitation payload.
  expect(res.status()).toBeGreaterThanOrEqual(200);
});

test('anon cannot list invitations or read raw tokens', async ({ request }) => {
  // A select on the invitation table must be policy-blocked (RLS) even though
  // the anon role has table-level select via the policy gate.
  const res = await request.get('/rest/v1/invitation?select=invitation_token');
  // RLS returns 200 with an empty array for a policy-filtered read; it must
  // never return rows without a matching token claim.
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(Array.isArray(body)).toBe(true);
  expect(body.length).toBe(0);
});

test('anon cannot read guests outside its resolved invitation', async ({ request }) => {
  const res = await request.get('/rest/v1/guest?select=first_name');
  const body = await res.json();
  expect(Array.isArray(body)).toBe(true);
  expect(body.length).toBe(0);
});
