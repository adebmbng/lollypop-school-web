# Task 5 report — browser coverage and integration hardening

Status: complete

## Scope

- Added `e2e/journey-shell.spec.ts` with public fixture coverage for the desktop shell and atlas, same-page chapter navigation, Explore keyboard search/activation, 390px mobile menu focus, blocked images, reduced motion, and serious/critical axe violations.
- Added no invitation/profile token assertions and no new child or attendance data.
- Kept the existing route contracts and privacy boundaries intact.

## Integration fixes

- `RouteFocusManager` now observes the document when a hash target is not mounted yet, then scrolls once the target appears. This fixes same-page Explore activation through the route transition without polling or arbitrary delays.
- Hash scrolling uses `prefersReducedMotion()` and keeps route focus/title/noindex behavior unchanged.
- Dialog and Explore-trigger focus restoration uses `{ preventScroll: true }`, so restoring keyboard focus does not undo the requested chapter scroll position.
- The keyboard E2E test waits for the visible Explore control before sending `Ctrl+K`, making readiness explicit rather than relying on an effect timing race.
- The Playwright suite runs with one worker. Evidence showed the existing invitation flows and the new shell flow were nondeterministic at two/four workers under the full fixture-backed preview; one worker is deterministic without relaxing assertions or test timeouts.

## TDD and verification evidence

Red/reproduction:

- The first full shell run exposed two failures: Explore keyboard activation could race before the dialog listener was mounted, and Explore chapter activation left the viewport at the header.
- The focused two-test reproduction confirmed both failures in isolation.
- After adding the explicit visible Explore readiness check, the first test passed while the chapter test still failed.
- A temporary diagnostic showed `scrollY: 0` and no `#chapter-wonder` element immediately after navigation, confirming the one-shot hash lookup ran before the routed chapter content mounted. The diagnostic was removed before commit.
- Full-suite resource evidence: four workers produced 26/30 with two invitation timing failures and two shell readiness/scroll failures; two workers produced 29/30 with one invitation state failure. The invitation suite passed independently with one worker.

Green:

- `npm run test:e2e -- e2e/journey-shell.spec.ts -g 'Explore keyboard activation of a chapter' --workers=1` — 1 passed after the mutation-observer/focus fix.
- `npm run test:e2e -- e2e/journey-shell.spec.ts --workers=1` — 8 passed.
- `npm test -- src/app/route-focus.test.tsx src/components/feedback/Dialog.test.tsx src/components/layout/JourneyHeader.test.tsx src/app/App.test.tsx` — 4 files, 15 tests passed.
- `npm run typecheck` — passed.
- `npm run lint` — passed with existing repository warning-only output.
- `npm run build` — passed; unresolved runtime font references remain unchanged (`/fonts/fraunces-variable.woff2`, `/fonts/manrope-variable.woff2`).
- `npm run test:e2e` — 30 passed with one worker in 2.7 minutes.

## Accessibility and resilience decisions

- Browser assertions use visible roles, accessible names, focus, and URL/heading contracts rather than implementation classes.
- Image-blocked coverage asserts that atlas links, practical copy, and long-form headings remain usable without image responses.
- Reduced-motion coverage asserts shell/atlas availability and no long-running computed transitions or animations.
- The axe check fails on any serious or critical landing-page violation.
- The shell remains usable without camera permission, WebGL, generated art, or private token resolution.

## Remaining risks

- The one-worker browser suite is intentionally slower but stable for the current fixture-backed preview; parallel capacity can be revisited if the test data/service isolation changes.
- Browser tests do not replace real-device visual regression, low-power, printed-QR, or organizer acceptance review.
- Production font files remain deployment/runtime assets and are not bundled by the current build.
