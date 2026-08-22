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

## Task 4 Round 1 reviewer-fix report

Date:
- Saturday, August 22, 2026

Review baseline:
- Prior Task 4 implementation: `de7ddb71b1af4c918361d9d75479a9185b557895` (`de7ddb7`)
- Fix scope: Accessibility handoff, Scanner handoff, and focused test evidence only
- Fix implementation commit: `e06b65838f31a85787c9c6494c417380a5a9e4e9` (`e06b658`)
- Report commit: assigned when this appendix is committed

Files changed in this fix:
- `src/components/story/GuestPageFrame.tsx`
- `src/components/story/GuestPageFrame.module.css`
- `src/components/story/GuestStory.test.tsx`
- `src/features/event/pages/AccessibilityPage.tsx`
- `src/features/event/pages/AccessibilityPage.test.tsx`
- `src/features/profile/pages/ScannerPage.tsx`
- `src/features/profile/pages/ScannerPage.test.tsx`

Reviewer issues addressed:

1. Accessibility routing

- Replaced the temporary plain `<a href="/venue">` with the existing router-aware `<Link to="/venue">` pattern inside `Button asChild`.
- Updated `AccessibilityPage.test.tsx` to render the page inside `MemoryRouter` and `Routes`.
- Added a route transition assertion: clicking “Check the venue plan” renders the `/venue` route fixture, proving SPA navigation rather than only checking an `href`.
- No event data, heading, public route, or privacy behavior changed.

2. Scanner next-step contract

- Removed the `#manual-title` link from the frame-level handoff because the frame renders after the manual-entry section and the link therefore moved focus upward.
- Replaced it with the explanatory text: “A valid private code is the next step; camera access is optional.”
- Kept the existing manual form, token validation, camera opt-in, camera cleanup, QR decoding, and privacy copy unchanged.
- Added an assertion that the old “Enter the code manually” frame-level link is absent while the manual heading and form remain present.

3. Stronger shared-frame evidence

- Added `GuestStory.test.tsx` coverage for routeCode-only metadata, routeLabel-only metadata, omission of both props, and separator omission for partial metadata.
- Added a static `data-motion-mode="static"` frame hook and a focused test for the hook and content style hook.
- Added a `prefers-reduced-motion: reduce` rule that disables animation and transition behavior for the static guest frame and its descendants/pseudo-elements.
- Added page-level metadata assertions for Accessibility and Scanner, plus the safe SPA and no-upward-anchor handoff contracts.

TDD evidence for this fix:

Red command:

```text
rtk npm test -- src/components/story/GuestStory.test.tsx src/features/event/pages/AccessibilityPage.test.tsx src/features/profile/pages/ScannerPage.test.tsx
```

Red result after correcting one test-only stale-DOM assertion:

```text
Test Files  3 failed (3)
Tests       3 failed | 9 passed (12)
```

The three expected failures were:

```text
GuestStory.test.tsx > guest story primitives > marks the frame with a static motion hook for reduced-motion styling
Expected the element to have attribute: data-motion-mode="static"
Received: null

AccessibilityPage.test.tsx > AccessibilityPage > uses SPA navigation for the venue handoff
Unable to find an element with the text: Venue route reached
Not implemented: navigation to another Document

ScannerPage.test.tsx > ScannerPage > keeps manual entry equal and does not request camera access on mount
Unable to find an element with the text: A valid private code is the next step; camera access is optional.
```

Green command:

```text
rtk npm test -- src/components/story/GuestStory.test.tsx src/features/event/pages/AccessibilityPage.test.tsx src/features/profile/pages/ScannerPage.test.tsx
```

Green result:

```text
Test Files  3 passed (3)
Tests       12 passed (12)
exit_code=0
```

Focused Task 4 suite:

```text
rtk npm test -- src/components/story/GuestStory.test.tsx src/features/event/pages src/features/schedule/pages src/features/invitation/pages src/features/seating/pages src/features/profile/pages
```

The first run had one transient timeout in the existing HomePage test:

```text
HomePage.test.tsx (1 test | 1 failed)
Test Files  1 failed | 13 passed (14)
Tests       1 failed | 25 passed (26)
Error: Test timed out in 5000ms.
exit_code=1
```

Investigation evidence:

```text
rtk npm test -- src/features/event/pages/HomePage.test.tsx
Test Files  1 passed (1)
Tests       1 passed (1)
exit_code=0
```

The exact focused command was immediately rerun without changing HomePage or its test:

```text
Test Files  14 passed (14)
Tests       26 passed (26)
exit_code=0
```

Static quality checks:

```text
rtk npm run typecheck
> tsc -b
exit_code=0
```

```text
rtk npm run lint
exit_code=0
```

Lint output was warning-only and unchanged in scope:

```text
src/test/render.tsx:5:1: warning react(only-export-components): This rule can't verify that `export *` only exports components.
scripts/generate-qr-test-cards.mjs:34:3: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
scripts/generate-qr-test-cards.mjs:36:1: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
src/components/feedback/toast.tsx:86:17: warning react(only-export-components): Fast refresh only works when a file only exports components. Use a new file to share constants or functions between components.
supabase/tests/rls/backend-harness.mjs:40:3: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
supabase/tests/rls/backend-harness.mjs:49:5: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
supabase/tests/rls/backend-harness.mjs:51:5: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
supabase/tests/rls/backend-harness.mjs:60:3: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
supabase/tests/rls/backend-harness.mjs:70:3: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
supabase/tests/rls/backend-harness.mjs:95:3: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
supabase/tests/rls/backend-harness.mjs:123:1: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
supabase/tests/rls/backend-harness.mjs:169:1: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
src/app/error-boundary.tsx:24:5: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
supabase/tests/seed-remote.mjs:32:3: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
supabase/tests/seed-remote.mjs:41:5: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
supabase/tests/seed-remote.mjs:44:5: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
supabase/tests/seed-remote.mjs:207:1: warning eslint(no-console): Unexpected console statement. help: Delete this console statement.
```

```text
rtk npm run build
> tsc -b && vite build
vite v8.2.1 building client environment for production...
transforming...✓ 312 modules transformed.
✓ built in 1.49s
PWA v1.3.0
mode      generateSW
precache  49 entries (858.86 KiB)
files generated
  dist/sw.js
  dist/workbox-6829fd8d.js
/fonts/fraunces-variable.woff2 referenced in /fonts/fraunces-variable.woff2 didn't resolve at build time, it will remain unchanged to be resolved at runtime
/fonts/manrope-variable.woff2 referenced in /fonts/manrope-variable.woff2 didn't resolve at build time, it will remain unchanged to be resolved at runtime
exit_code=0
```

```text
rtk git diff --check
exit_code=0
```

Decisions and risks:

- The router-aware Accessibility handoff required a router in the page test harness; the test harness was corrected instead of weakening the production route behavior.
- The Scanner next step is intentionally explanatory because the safe manual-entry target is earlier in the document and no new forward route is authorized by the scanner contract.
- The static motion hook documents that the shared frame has no required motion and gives reduced-motion CSS a stable selector; it does not change token state or camera behavior.
- The focused suite’s first timeout was not reproducible in isolation or on the immediate rerun. It is recorded as a runner-timing risk, not “fixed” by changing an unrelated timeout.
- Later Task 5 browser-level responsive, image-blocked, and axe verification remains outstanding.
- The pre-existing local modification to `development-task.md` remains untouched and unstaged.
