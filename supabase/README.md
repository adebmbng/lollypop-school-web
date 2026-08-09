# Supabase backend (Phase 3)

This directory holds the Postgres schema, RLS policies, and seed data for the
tokenized invitation/RSVP backend.

## Status: migration required on the target project

The frontend uses the Supabase adapters when public client variables are
configured. Apply all migrations, including `0005_submit_rsvp.sql` and
`0007_bandung_location.sql`, to the deployed Supabase project before treating
RSVP or the location as live. The browser must use only the anon key; the
service-role key is for server-side migration and test tooling only.

## To apply

1. `supabase login` and link this project.
2. `supabase db push` (or `supabase migration up`).
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`.
4. Run the RLS tests (see `tests/`) against the live project.

The public RSVP flow cannot fall back to local browser writes: if
`submit_rsvp` is missing, the UI must report a failed server submission rather
than pretending the response was saved.

## RLS tests

`tests/rls/*.spec.ts` are Playwright tests that drive the live project with the
anon key and assert that unauthenticated/anonymous clients can only read rows
their token authorizes and can never read invitation tokens, PII bulk, or
guests outside their household.
