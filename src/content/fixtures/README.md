# Fixture policy

Development runs on unmistakably fictional fixtures. Production content is never
invented and never shipped until the organizer supplies and approves it.

## Rules

1. **Obvious fiction where needed.** Event dates, guest data, seat inventory,
   and operational details remain clearly fictional (`2026-06-12`). Verified
   public school facts such as the branch address and general contact channel
   may be used, but they do not make the event production-approved. No real
   child names, birthdays, photos, aspirations, parent details, invitation
   tokens, or attendance data.
2. **Typed boundaries.** Fixtures live behind the same Zod schemas as real
   data. The UI cannot tell a fixture from production input, so a schema change
   catches both.
3. **One location.** All fixture data lives in `src/content/fixtures/`. Do not
   scatter sample data inside components.
4. **No production leak.** Nothing in a fixture may be mistaken for real data
   in logs, analytics, generated images, or URLs. Personal-data-shaped fields
   (allergies, accessibility requests, guest notes) use obviously fake values.
5. **Flags for gated behavior.** Privacy/consent-gated features (selfie reveal,
   admin, real-seat transactions) remain disabled behind configuration when the
   organizing input is missing.

## How to add a fixture

1. Define (or extend) the typed schema in `src/features/<feature>/schema.ts`.
2. Add the fictional data in `src/content/fixtures/<feature>.ts`.
3. Reference it through a repository adapter, never directly in a component.
4. Add a unit test that validates the fixture against the schema.
