# Supabase backend (Phase 3)

This directory holds the Postgres schema, RLS policies, and seed data for the
tokenized invitation/RSVP backend.

## Status: BLOCKED (external)

The SQL artifacts here are **committed and reviewed** but **not yet run against
a real Supabase project**, because the repository has no `VITE_SUPABASE_URL` /
`VITE_SUPABASE_ANON_KEY` and no logged-in CLI. Per AGENTS.md blocked-task
behavior, live RLS enforcement and RLS tests are recorded as a genuine external
blocker. The frontend flows interoperate through the `InvitationRepository`
boundary (`src/features/invitation/repository.ts`), which a Supabase adapter
can replace without UI changes.

## To apply

1. `supabase login` and link this project.
2. `supabase db push` (or `supabase migration up`).
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`.
4. Add a `SupabaseInvitationRepository` implementing `InvitationRepository`,
   then swap it in where `fixtureInvitationRepository` is used.
5. Run the RLS tests (see `tests/`) against the live project.

## RLS tests

`tests/rls/*.spec.ts` are Playwright tests that drive the live project with the
anon key and assert that unauthenticated/anonymous clients can only read rows
their token authorizes and can never read invitation tokens, PII bulk, or
guests outside their household.
