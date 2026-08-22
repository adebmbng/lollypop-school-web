Status: completed

Task: Task 4 — Refine the shared guest page workspace

Date:
- Saturday, August 22, 2026

Branch:
- `feat/threeui-inspired-journey-ui`

Base SHA:
- Brief-specified starting point: `acca219`

Commit SHA(s):
- Task 4 implementation commit: `de7ddb71b1af4c918361d9d75479a9185b557895` (`de7ddb7`)
- Task 4 report commit: pending at report-write time

Files changed:
- `src/components/story/GuestPageFrame.tsx`
- `src/components/story/GuestPageFrame.module.css`
- `src/components/story/GuestStory.test.tsx`
- `src/features/schedule/pages/SchedulePage.tsx`
- `src/features/event/pages/VenuePage.tsx`
- `src/features/event/pages/PrivacyPage.tsx`
- `src/features/event/pages/AccessibilityPage.tsx`
- `src/features/event/pages/OfflinePage.tsx`
- `src/features/invitation/pages/RsvpEntryPage.tsx`
- `src/features/invitation/pages/InvitationPage.tsx`
- `src/features/invitation/pages/RsvpPage.tsx`
- `src/features/seating/pages/SeatsPage.tsx`
- `src/features/invitation/pages/ConfirmationPage.tsx`
- `src/features/profile/pages/GraduateProfilePage.tsx`
- `src/features/profile/pages/ScannerPage.tsx`

What changed:
- Extended `GuestPageFrameProps` with optional `routeCode`, `routeLabel`, and `nextStep` while leaving `theme`, `children`, `ariaLabelledBy`, and art behavior intact.
- Added a compact route-metadata row before the page body and a normal-flow “Next step” handoff after the page body.
- Kept route metadata in the accessibility tree; only the decorative separator rule is `aria-hidden`.
- Preserved token resolution, repository calls, page headings, route params, privacy rules, recovery semantics, and existing action groups.
- Applied coherent metadata/handoffs to the allowed public and token-gated guest pages only, with public-safe links or explanatory next-step text where a direct forward jump would have been unsafe.

Route metadata and handoff decisions:
- Schedule: `EVENT / 01` → Venue handoff (`/venue`)
- Venue: `EVENT / 02` → RSVP handoff (`/rsvp`)
- Privacy: `TRUST / 01` → Accessibility handoff (`/accessibility`)
- Accessibility: `TRUST / 02` → Venue handoff (`/venue`)
- Offline: `OFFLINE / 01` → reconnect guidance text only
- RSVP entry: `INVITE / 00` → Schedule handoff (`/schedule`)
- Invitation: `INVITE / 01` → conditional RSVP/update-response handoff only after the invitation is opened; instructional text before that
- RSVP: `INVITE / 02` → explanatory text describing the next destination (seats or confirmation) without bypassing submission
- Seats: `PLAN / 03` → explanatory text describing hold/confirmation flow without bypassing confirmation logic
- Confirmation: `INVITE / 03` → Venue or Schedule handoff depending on accepted/declined state
- Graduate profile: `PROFILE / 01` → Privacy handoff (`/privacy`)
- Scanner: `PROFILE / 00` → same-page manual-entry handoff (`#manual-title`)

Red/green TDD evidence:

Red:
- Extended the shared-frame test first in:
  - `src/components/story/GuestStory.test.tsx`
- Ran:
  - `npm test -- src/components/story/GuestStory.test.tsx`
- Observed intended failure:
  - `TestingLibraryElementError: Unable to find an accessible element with the role "link" and name "Continue to venue details"`
  - the rendered frame output showed no route metadata or next-step content, confirming the feature was missing rather than the test being miswired

Green:
- Implemented the minimal shared-frame rendering plus allowed route-page wiring.
- Re-ran:
  - `npm test -- src/components/story/GuestStory.test.tsx`
- Exact output:
  - `Test Files  1 passed (1)`
  - `Tests  5 passed (5)`

Focused-suite verification:
- Ran:
  - `npm test -- src/components/story/GuestStory.test.tsx src/features/event/pages src/features/schedule/pages src/features/invitation/pages src/features/seating/pages src/features/profile/pages`
- First rerun failure:
  - `src/features/event/pages/AccessibilityPage.test.tsx`
  - `TypeError: Cannot destructure property 'basename' of 'React10.useContext(...)' as it is null.`
  - cause: the new Accessibility handoff used `Link`, but that page’s existing test renders outside a router
- Fix:
  - changed the Accessibility handoff to a plain anchor (`<a href="/venue">`) to keep the page public-safe without expanding router requirements
- Final focused-suite output:
  - `Test Files  14 passed (14)`
  - `Tests  23 passed (23)`

Verification:
- `npm test -- src/components/story/GuestStory.test.tsx`
  - `Test Files  1 passed (1)`
  - `Tests  5 passed (5)`
- `npm test -- src/components/story/GuestStory.test.tsx src/features/event/pages src/features/schedule/pages src/features/invitation/pages src/features/seating/pages src/features/profile/pages`
  - `Test Files  14 passed (14)`
  - `Tests  23 passed (23)`
- `npm run typecheck`
  - first post-implementation run failed on strict-null handling in `GuestStory.test.tsx`:
    - `src/components/story/GuestStory.test.tsx(66,12): error TS2532: Object is possibly 'undefined'.`
  - fixed by narrowing the queried DOM nodes before using them
  - final output: `> tsc -b`
- `npm run lint`
  - passed with existing repository warning-only output
  - warnings remained outside this slice in:
    - `scripts/generate-qr-test-cards.mjs`
    - `supabase/tests/rls/backend-harness.mjs`
    - `supabase/tests/seed-remote.mjs`
    - `src/test/render.tsx`
    - `src/app/error-boundary.tsx`
    - `src/components/feedback/toast.tsx`
- `npm run build`
  - final exact output included:
    - `transforming...✓ 312 modules transformed.`
    - `✓ built in 2.61s`
    - `PWA v1.3.0`
    - `precache  49 entries (858.62 KiB)`
  - unresolved runtime font references remained unchanged from earlier work:
    - `/fonts/fraunces-variable.woff2`
    - `/fonts/manrope-variable.woff2`
- `git diff --check`
  - passed

Files/behavior intentionally not changed:
- No later-task files were touched.
- No repository adapters, route contracts, headings, token cleanup, invitation/profile recovery logic, camera privacy behavior, or seat/RSVP authority rules were changed.
- No new dependency, generated image, motion library, or WebGL behavior was introduced.
- The unrelated local modification to `development-task.md` was preserved and excluded from staging/commit.

Risks / follow-up:
- This slice does not perform the later Task 5 browser-level responsive/image-blocked/axe audit; it only preserves reduced-motion-safe structure and passes the focused component/page suite plus typecheck/lint/build.
- Some pages now surface intentional duplicate destination links between existing action groups and the new “Next step” handoff; this is acceptable for the current workspace refinement, but future UX polish could deduplicate if the broader shell audit finds it noisy.
