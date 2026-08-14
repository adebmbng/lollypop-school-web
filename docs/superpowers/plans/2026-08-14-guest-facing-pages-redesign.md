# Guest-Facing Pages Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extend the approved Journey to Tomorrow storybook experience across every guest-facing route while preserving the existing privacy, RSVP, seating, profile, scanner, and offline behavior.

**Architecture:** Add a small `src/components/story` presentation layer for the shared guest shell, page introductions, journey progress, keepsake cards, trust explanations, actions, and asynchronous states. Refactor each guest page to compose those primitives around its existing typed repositories and business logic, keeping CSS/SVG as the source of truth for interactive maps, timelines, QR framing, and scanner chrome. Generate one optional seating atmosphere in the existing art direction, with a CSS-only fallback.

**Tech Stack:** React 19, TypeScript strict mode, React Router, CSS Modules, inline SVG, existing motion hooks/utilities, Vitest + Testing Library, Playwright, Vite. No new runtime dependency.

## Global Constraints

- Keep TypeScript strict and do not introduce `any` without an explanatory comment.
- Build mobile-first and verify at 320px, 390px, tablet, and desktop widths.
- Preserve semantic HTML, keyboard access, visible focus, screen-reader labels, and the existing route-focus behavior.
- Keep event, invitation, RSVP, seat, and profile data in typed repositories/configuration rather than duplicating it in presentation components.
- Use fictional fixtures only; never add real child names, photos, birthdays, aspirations, parent details, tokens, or attendance data.
- Preserve server-side authorization, transactional RSVP writes, server-authoritative seat holds, and high-entropy revocable token boundaries.
- The scanner may perform local QR detection only. It must not identify a child, compare biometric embeddings, upload camera frames, or persist a photo.
- Camera access on `/scan` must begin only after an explicit “Use camera” action; manual code entry must remain equally prominent.
- Use existing generated assets and add only the optional seating atmosphere described in Task 7. Generated art must contain no text, logo, QR code, critical UI, or identifiable person.
- Full motion is the default on capable devices. `prefers-reduced-motion: reduce` removes movement without removing content; capability fallback disables optional decoration only when the device cannot safely sustain it.
- Do not add scroll hijacking, autoplay audio, WebGL requirements, or a motion dependency.
- Lazy-load scanner, QR-heavy, seat-map, and heavier motion work so the root route remains lightweight.
- Use `apply_patch` for source and documentation edits; preserve unrelated work.

## File map

Shared presentation files:

- Create `src/components/story/GuestPageFrame.tsx` and `src/components/story/GuestPageFrame.module.css` for the route theme, page landmark wrapper, atmosphere layers, and shared content width.
- Create `src/components/story/StoryIntro.tsx` and `src/components/story/StoryIntro.module.css` for eyebrow, title, emotional line, and practical lead copy.
- Create `src/components/story/JourneyProgress.tsx` and `src/components/story/JourneyProgress.module.css` for semantic progress/navigation stages.
- Create `src/components/story/KeepsakeCard.tsx` and `src/components/story/KeepsakeCard.module.css` for paper object variants.
- Create `src/components/story/TrustPanel.tsx` and `src/components/story/TrustPanel.module.css` for privacy, consent, camera, and reservation explanations.
- Create `src/components/story/ActionGroup.tsx` and `src/components/story/ActionGroup.module.css` for primary, secondary, and recovery actions.
- Create `src/components/story/StoryState.tsx` and `src/components/story/StoryState.module.css` for loading, invalid, expired, revoked, offline, conflict, and error states.
- Create `src/components/story/index.ts` for typed public exports.
- Create `src/components/story/GuestStory.test.tsx` for the shared primitive contract.

Public route files:

- Modify `src/features/schedule/pages/SchedulePage.tsx`; create `src/features/schedule/pages/SchedulePage.module.css` and `src/features/schedule/pages/SchedulePage.test.tsx`.
- Modify `src/features/schedule/components/LiveRundown.tsx` and `src/features/schedule/components/LiveRundown.module.css`; extend `src/features/schedule/components/LiveRundown.test.tsx` for semantic timeline behavior.
- Modify `src/features/event/pages/VenuePage.tsx`; create `src/features/event/pages/VenuePage.module.css` and `src/features/event/pages/VenuePage.test.tsx`.
- Modify `src/features/event/pages/PrivacyPage.tsx`; create `src/features/event/pages/PrivacyPage.module.css` and `src/features/event/pages/PrivacyPage.test.tsx`.
- Modify `src/features/event/pages/AccessibilityPage.tsx`; create `src/features/event/pages/AccessibilityPage.module.css` and `src/features/event/pages/AccessibilityPage.test.tsx`.
- Modify `src/features/event/pages/OfflinePage.tsx`; create `src/features/event/pages/OfflinePage.module.css` and `src/features/event/pages/OfflinePage.test.tsx`.

Invitation and family route files:

- Modify `src/features/invitation/pages/RsvpEntryPage.tsx` and `src/features/invitation/pages/RsvpEntryPage.module.css`; extend `src/features/invitation/pages/RsvpEntryPage.test.tsx`.
- Modify `src/features/invitation/pages/InvitationPage.tsx` and `src/features/invitation/pages/InvitationPage.module.css`; create `src/features/invitation/pages/InvitationPage.test.tsx`.
- Modify `src/features/invitation/pages/RsvpPage.tsx` and `src/features/invitation/pages/RsvpPage.module.css`; create `src/features/invitation/pages/RsvpPage.test.tsx`.
- Modify `src/features/seating/pages/SeatsPage.tsx` and `src/features/seating/pages/SeatsPage.module.css`; create `src/features/seating/pages/SeatsPage.test.tsx`.
- Modify `src/features/invitation/pages/ConfirmationPage.tsx` and `src/features/invitation/pages/ConfirmationPage.module.css`; create `src/features/invitation/pages/ConfirmationPage.test.tsx`.

Profile, scanner, assets, and project records:

- Modify `src/features/profile/pages/GraduateProfilePage.tsx` and `src/features/profile/pages/GraduateProfilePage.module.css`; create `src/features/profile/pages/GraduateProfilePage.test.tsx`.
- Modify `src/features/profile/pages/ScannerPage.tsx` and `src/features/profile/pages/ScannerPage.module.css`; create `src/features/profile/pages/ScannerPage.test.tsx`.
- Add generated `public/generated/seating-atmosphere.png` and `public/generated/seating-atmosphere-mobile.png` in Task 7, with optional `<picture>` use and CSS fallback.
- Modify `docs/asset-prompts.md` with the exact seating-atmosphere prompts before consuming the generated files.
- Append implementation evidence and the next task to the Development Log in `development-task.md` after each coherent slice.

---

### Task 1: Build the shared guest story primitives

**Files:**

- Create the shared files listed under “Shared presentation files” above.
- Test: `src/components/story/GuestStory.test.tsx`.

**Interfaces:**

- `GuestPageFrame` consumes `theme`, optional `art`, and children; produces a themed `<main>`-compatible page section with `data-route-theme` and an optional `aria-labelledby` connection.
- `StoryIntro` consumes `eyebrow`, `title`, optional `lead`, and optional `children`; produces one heading and practical supporting copy in normal document flow.
- `JourneyProgress` consumes `steps: readonly { key: string; label: string; href?: string; status?: 'current' | 'complete' | 'upcoming' }[]`, `ariaLabel`, and optional `onStepSelect`; produces an ordered list with `aria-current="step"` on the current item.
- `KeepsakeCard` consumes `tone: 'cream' | 'coral' | 'mint' | 'violet' | 'ink'` and children; produces a semantic section/article wrapper with a stable class hook.
- `TrustPanel` consumes `title`, `children`, and optional `href`/`linkLabel`; produces a labeled explanatory panel with no hidden required copy.
- `ActionGroup` consumes children and optional `align`; produces a `nav` or div with consistent gaps and focus-safe controls.
- `StoryState` consumes `kind: 'loading' | 'empty' | 'invalid' | 'expired' | 'revoked' | 'offline' | 'conflict' | 'error'`, `title`, `description`, and optional recovery children; produces a live status only for loading and alert only for error/conflict.

- [ ] **Step 1: Write failing shared-component tests.**

  Add tests that render `GuestPageFrame` with `StoryIntro`, assert the supplied heading and lead copy, render `JourneyProgress` with current/complete/upcoming steps and assert the ordered list plus `aria-current`, render `TrustPanel` with its privacy link, and render `StoryState` for loading/error to assert the correct live-region roles.

- [ ] **Step 2: Run the shared tests and verify the intended failure.**

  Run `npm test -- src/components/story/GuestStory.test.tsx`. The test must fail because the new shared module is not yet implemented, not because the test harness or import aliases are broken.

- [ ] **Step 3: Implement the primitives and CSS.**

  Add the typed props above, use `ReactNode` rather than duplicated page markup, expose route themes through `data-route-theme`, keep decorative SVG/CSS layers `aria-hidden`, and style the mobile layout first. Add desktop expansion at the existing breakpoint range. Use only opacity/transform transitions and allow global reduced-motion rules to collapse timing.

- [ ] **Step 4: Run the shared tests and typecheck.**

  Run `npm test -- src/components/story/GuestStory.test.tsx` and `npm run typecheck`. Expected result: the shared tests pass and TypeScript reports no new errors.

- [ ] **Step 5: Commit the shared primitive slice.**

  Run `git add src/components/story` and `git commit -m "feat: add guest story primitives"` after the targeted checks pass.

### Task 2: Redesign the public information routes

**Files:**

- Modify/create the schedule, venue, privacy, accessibility, and offline files listed under “Public route files.”
- Reuse `src/features/event/sections/BandungArrival.tsx` and its existing data contract; do not duplicate venue fixtures.
- Tests: the five new page tests plus the existing `LiveRundown` tests.

**Interfaces:**

- Public pages consume `useEvent()` and the existing `rundownFixture`; they produce the same route URLs and calendar/directions actions.
- `LiveRundown` continues to consume `items` and `timezone`, but its ordered list gets a visible timeline presentation and a stable accessible label.

- [ ] **Step 1: Write failing route tests for the new page contracts.**

  For each page, assert the new title, the route-specific practical content, one shared primitive marker such as `[data-route-theme]`, and the main recovery link/action. For schedule, assert an ordered timeline and RSVP link; for venue, assert the address and directions link; for privacy, assert camera/token/never-collected headings; for accessibility, assert camera-free and motion guidance; for offline, assert the cached-information boundary.

- [ ] **Step 2: Run the public route tests and verify they fail for missing treatment.**

  Run `npm test -- src/features/schedule/pages/SchedulePage.test.tsx src/features/event/pages/VenuePage.test.tsx src/features/event/pages/PrivacyPage.test.tsx src/features/event/pages/AccessibilityPage.test.tsx src/features/event/pages/OfflinePage.test.tsx`. Confirm the failures are assertions against the old page composition, not setup errors.

- [ ] **Step 3: Implement the public page compositions.**

  Wrap each loaded page with `GuestPageFrame` and `StoryIntro`. Use `KeepsakeCard` for event details, practical venue cards, privacy sections, accessibility commitments, and offline boundaries. Keep the schedule as an ordered list, use CSS/SVG for the timeline path, keep address text ahead of arrival art, and use `StoryState` for existing loading/error branches. Preserve all current event data, calendar URLs, directions URLs, and links.

- [ ] **Step 4: Style responsive states and motion.**

  Add page-specific CSS Modules with route color variables, layered paper surfaces, 320px-safe wrapping, focus-visible styles, and full-motion entrance/marker treatments. Use existing generated arrival art only on venue; use CSS/SVG for schedule/privacy/accessibility/offline motifs. Ensure the offline page has no remote-image dependency.

- [ ] **Step 5: Run targeted public checks.**

  Run the five page tests, `npm test -- src/features/schedule/components/LiveRundown.test.tsx`, and `npm run typecheck`. Expected result: all targeted tests pass with no new TypeScript errors.

- [ ] **Step 6: Commit the public route slice.**

  Run `git add src/features/schedule src/features/event/pages src/features/schedule/components/LiveRundown.*` and `git commit -m "feat: redesign public guest pages"`.

### Task 3: Redesign invitation entry and invitation reveal

**Files:**

- Modify `src/features/invitation/pages/RsvpEntryPage.tsx` and `.module.css`.
- Modify `src/features/invitation/pages/InvitationPage.tsx` and `.module.css`.
- Create `src/features/invitation/pages/InvitationPage.test.tsx` and extend `RsvpEntryPage.test.tsx`.
- Reuse `src/features/invitation/components/InvitationRecovery.tsx` and its state semantics.

**Interfaces:**

- `RsvpEntryPage` still validates with `isValidTokenShape` and navigates to `/i/:invitationToken`.
- `InvitationPage` still resolves with `useInvitation`, reads event data with `useEvent`, and keeps envelope open/skip focus handoff.

- [ ] **Step 1: Write failing entry/reveal tests.**

  Extend the entry test to assert a coral/cream themed frame, code explanation, error recovery link, and no token exposure in the page heading. Add invitation tests for loading, recovery, closed envelope with both controls, opening focus handoff, loaded greeting/date/venue/deadline, privacy panel, and the correct pending versus previously-responded action.

- [ ] **Step 2: Run the tests and verify red.**

  Run `npm test -- src/features/invitation/pages/RsvpEntryPage.test.tsx src/features/invitation/pages/InvitationPage.test.tsx`. Confirm the new assertions fail against the current markup before changing production code.

- [ ] **Step 3: Implement the keepsake entry and envelope compositions.**

  Use `GuestPageFrame`, `StoryIntro`, `KeepsakeCard`, `TrustPanel`, and `ActionGroup`. Keep the input behavior, exact token-shape validation intent, route navigation, and `InvitationRecovery` statuses unchanged. Preserve “Open invitation” and “Skip animation” as visible keyboard controls, and keep the heading focus handoff after opening.

- [ ] **Step 4: Add invitation art and motion-safe CSS.**

  Use the existing `invitation-card` art as a decorative paper layer with a CSS fallback. Add staged seal/card/path motion on capable devices, keep content visible if the image is blocked, and let reduced motion collapse the envelope transition without changing focus or content order.

- [ ] **Step 5: Run targeted invitation checks.**

  Run both invitation page tests, `npm run typecheck`, and the existing token tests. Expected result: pending, accepted, declined, invalid, and loading branches remain covered.

- [ ] **Step 6: Commit the invitation slice.**

  Run `git add src/features/invitation/pages` and `git commit -m "feat: redesign invitation keepsake flow"`.

### Task 4: Redesign the RSVP wizard

**Files:**

- Modify `src/features/invitation/pages/RsvpPage.tsx` and `.module.css`.
- Create `src/features/invitation/pages/RsvpPage.test.tsx`.
- Reuse `rsvpDraft.ts`, `rsvpValidation.ts`, `invitationRepository`, and `InvitationRecovery` without changing their data contracts.

**Interfaces:**

- The existing `Step` order remains `attending | guests | details | review`.
- Existing `buildSubmission`, `validateRsvp`, draft persistence, and `submitRsvp` remain the source of truth.

- [ ] **Step 1: Write failing wizard tests.**

  Render the wizard with a loaded fixture invitation and assert the four-step ordered progress, current-step state, attending choices, disabled/enabled Continue behavior, guest selection, details labels, review summary, back link, submit label, and error state. Add a test that the declined response follows the dignified no-attendance copy and still submits through the existing repository boundary.

- [ ] **Step 2: Run the wizard tests and verify red.**

  Run `npm test -- src/features/invitation/pages/RsvpPage.test.tsx`. Confirm failures are the intended missing visual/semantic contract, not unresolved test data.

- [ ] **Step 3: Implement the shared progress and keepsake form layout.**

  Replace the page-local progress markup with `JourneyProgress`, wrap each step in a `KeepsakeCard`, add `TrustPanel` copy for the private draft/response boundary, and use `ActionGroup` for navigation. Preserve every existing field, validation rule, draft effect, idempotency scope, and submit navigation.

- [ ] **Step 4: Add responsive form and motion styles.**

  Use coral active/gold complete markers, clear disabled states, visible error summaries, field-level error placement, normal vertical mobile flow, and staged card transitions that do not delay focus or validation. Ensure long guest names, notes, and error copy wrap at 320px.

- [ ] **Step 5: Run RSVP targeted checks.**

  Run `npm test -- src/features/invitation/pages/RsvpPage.test.tsx src/features/invitation/rsvpValidation.test.ts src/features/invitation/rsvpDraft.test.ts src/features/invitation/repository.test.ts` and `npm run typecheck`. Expected result: visual changes do not alter repository behavior.

- [ ] **Step 6: Commit the RSVP slice.**

  Run `git add src/features/invitation/pages/RsvpPage.*` and `git commit -m "feat: redesign RSVP journey"`.

### Task 5: Redesign seating and confirmation

**Files:**

- Modify `src/features/seating/pages/SeatsPage.tsx` and `.module.css`; create `src/features/seating/pages/SeatsPage.test.tsx`.
- Modify `src/features/invitation/pages/ConfirmationPage.tsx` and `.module.css`; create `src/features/invitation/pages/ConfirmationPage.test.tsx`.
- Reuse `src/features/seating/useSeats.ts`, `seatingLogic.ts`, `seatRepository`, existing invitation state, and calendar/directions helpers.

**Interfaces:**

- Seats continue to use `Seat`, `SeatHold`, `VenueLayout`, and repository result statuses without client-side authority changes.
- Confirmation continues to derive accepted/declined state from the loaded invitation and keeps all existing calendar, Google Calendar, directions, update, and back links.

- [ ] **Step 1: Write failing seating and confirmation tests.**

  Assert that seating renders a legend with non-color labels, a map group, an equivalent seat list, accessible-seat filter, recommendation/organizer action, hold countdown status, conflict alert, and confirm action. Assert that confirmation renders path/star success only for accepted state, keeps declined copy dignified, and exposes calendar/directions/update actions.

- [ ] **Step 2: Run the tests and verify red.**

  Run `npm test -- src/features/seating/pages/SeatsPage.test.tsx src/features/invitation/pages/ConfirmationPage.test.tsx`. Confirm failures target the new layout/state contract.

- [ ] **Step 3: Implement the seating keepsake and accessible map presentation.**

  Wrap the page with `GuestPageFrame`, `StoryIntro`, `KeepsakeCard`, `TrustPanel`, and `ActionGroup`. Keep map buttons and list buttons synchronized through the existing state. Give every seat an accessible name containing its label and status. Use CSS/SVG stage and path ornamentation rather than generated UI art; render the list as the practical equal fallback on mobile.

- [ ] **Step 4: Implement confirmation keepsake states.**

  Use `StoryState` for loading/recovery/error boundaries and keep confetti/path/star decoration behind the authoritative accepted result. Put the response summary in a `KeepsakeCard`, keep seats and calendar actions clear, and use the existing generated celebration art only as a decorative layer.

- [ ] **Step 5: Add responsive interaction and motion styles.**

  Use mint/sky availability, coral selection, gold recommendation/hold, and ink unavailable states with text/shape labels. Animate selection feedback only after a synchronous state update; make conflict and expiry messaging immediate. Keep confirmation celebration static in reduced motion and image-blocked states.

- [ ] **Step 6: Run seating/confirmation targeted checks.**

  Run the two page test files, `npm test -- src/features/seating/seatingLogic.test.ts src/features/seating/repository.test.ts`, `npm run typecheck`, and the relevant Playwright seating/confirmation flow if the fixture server is available.

- [ ] **Step 7: Commit the seating and confirmation slice.**

  Run `git add src/features/seating/pages src/features/invitation/pages/ConfirmationPage.*` and `git commit -m "feat: redesign seating and confirmation keepsakes"`.

### Task 6: Redesign profile and make camera access intentional

**Files:**

- Modify `src/features/profile/pages/GraduateProfilePage.tsx` and `.module.css`; create `src/features/profile/pages/GraduateProfilePage.test.tsx`.
- Modify `src/features/profile/pages/ScannerPage.tsx` and `.module.css`; create `src/features/profile/pages/ScannerPage.test.tsx`.
- Reuse `profileRepository`, `toDataUrl`, token resolver statuses, native `BarcodeDetector`, lazy `jsQR`, and existing cleanup behavior.

**Interfaces:**

- Graduate profile states remain `loading | loaded | invalid | revoked` with no partial private data before authorization resolves.
- Scanner continues to extract only `/g/:token` values matching the existing high-entropy token shape and supports manual entry without camera permission.

- [ ] **Step 1: Write failing profile/scanner tests.**

  Assert loaded profile name, portrait/placeholder, story chapters, QR keepsake explanation, privacy link, and no-data invalid/revoked states. Assert scanner first render has a manual code input and a separate “Use camera” button, does not call `getUserMedia` on mount, shows permission/error/retry states, navigates on a valid manual token, rejects malformed input, and stops tracks after an opted-in scan ends.

- [ ] **Step 2: Run the tests and verify red.**

  Run `npm test -- src/features/profile/pages/GraduateProfilePage.test.tsx src/features/profile/pages/ScannerPage.test.tsx`. Confirm the scanner test catches the current mount-time camera start before making the implementation change.

- [ ] **Step 3: Implement the profile keepsake.**

  Use `GuestPageFrame`, `StoryIntro`, `KeepsakeCard`, `TrustPanel`, and `StoryState`. Keep the approved portrait or `profile-placeholder`, existing profile fields, timeline, and QR generation. Render the QR in the existing utility/HTML flow over the quiet `qr-keepsake-frame`; explain revocable-token sharing without exposing raw token text in analytics or decorative content.

- [ ] **Step 4: Refactor scanner startup behind explicit intent.**

  Move the existing camera setup loop into a callback invoked only by the “Use camera” action. Keep `videoRef`, `requestAnimationFrame`, native/fallback detector selection, `handleDecoded`, and track cleanup in one lifecycle. Add a stop/retry path that always cancels the frame loop and stops every stream track. Render manual entry before camera activation and keep it available after permission denial.

- [ ] **Step 5: Add profile/scanner motion-safe styles.**

  Use profile-stage art, path strands, and staged story reveals on capable devices; keep the HTML story complete if art is blocked. Use a CSS/SVG scanner frame with a clear privacy note and static reduced-motion equivalent. Do not use face imagery, live capture as profile authorization, or hidden camera-only actions.

- [ ] **Step 6: Run profile/scanner targeted checks.**

  Run both new page test files, `npm test -- src/features/profile/repository.test.ts src/lib/qr/qr.test.ts src/lib/qr/qrDecode.test.ts`, and `npm run typecheck`. Expected result: scanner behavior changes only the start interaction and preserves decode/cleanup semantics.

- [ ] **Step 7: Commit the profile/scanner slice.**

  Run `git add src/features/profile/pages` and `git commit -m "feat: redesign profile and scanner journey"`.

### Task 7: Generate and integrate the optional seating atmosphere assets

**Files:**

- Modify `docs/asset-prompts.md` with the exact prompts below.
- Add `public/generated/seating-atmosphere.png` and `public/generated/seating-atmosphere-mobile.png` after image inspection and validation.
- Modify `src/features/seating/pages/SeatsPage.tsx` or `.module.css` only if the finished asset materially improves the map without competing with seat controls.

**Asset prompts:**

Use the existing global prompt prefix and negative constraints from `docs/asset-prompts.md`, then generate:

```text
Use case: illustration-story
Asset type: seating page decorative atmosphere, wide landscape
Primary request: a quiet illustrated auditorium arrival atmosphere for a kindergarten graduation seating page, with a soft paper-cut stage arch, rows of abstract empty chairs, a winding gold path leading toward the stage, small stars and mint leaves at the edges, and a calm open center reserved for HTML-rendered seat controls
Style/medium: premium contemporary storybook illustration with gouache and colored-pencil paper texture
Composition/framing: wide landscape, stage in the upper background, empty lower and central space for the interactive seat map, no perspective distortion that could imply real seat availability
Lighting/mood: warm dawn light, celebratory and welcoming, restrained depth
Color palette: storybook cream, ink navy, meadow mint, open sky blue, coral, star gold, soft dream violet
Constraints: decorative background only; no labels, numbers, letters, seat identifiers, UI controls, QR codes, logos, school signage, or critical information
Avoid: identifiable children or adults, faces, real venue landmarks, photorealism, simulated seat-status colors that could be mistaken for live availability, watermark
```

```text
Use case: illustration-story
Asset type: seating page decorative atmosphere, portrait mobile crop
Primary request: a portrait crop of the same quiet illustrated auditorium arrival atmosphere, with a small paper-cut stage arch high in the frame, a winding gold path rising from the lower edge, a few abstract empty chairs at the sides, and a simple open central corridor reserved for HTML-rendered seat controls
Style/medium: premium contemporary storybook illustration with gouache and colored-pencil paper texture
Composition/framing: portrait mobile composition, low visual density in the middle, no perspective distortion that could imply real seat availability
Lighting/mood: warm dawn light, celebratory and welcoming, restrained depth
Color palette: storybook cream, ink navy, meadow mint, open sky blue, coral, star gold, soft dream violet
Constraints: decorative background only; no labels, numbers, letters, seat identifiers, UI controls, QR codes, logos, school signage, or critical information
Avoid: identifiable children or adults, faces, real venue landmarks, photorealism, simulated seat-status colors that could be mistaken for live availability, watermark
```

- [ ] **Step 1: Record the prompts before generation.**

  Add both prompts under a new “Seating atmosphere” section in `docs/asset-prompts.md`, retaining the global no-text/no-identity constraints and the processing notes.

- [ ] **Step 2: Generate the two project-bound images with the built-in image tool.**

  Generate each prompt separately, inspect the result, and copy the selected outputs into the exact `public/generated/` paths. Do not overwrite an existing asset. If an output contains text, faces, simulated live seat labels, or a composition that hides controls, reject it and generate one targeted revision.

- [ ] **Step 3: Validate the raster files.**

  Confirm both files open, have the intended orientation, contain no prohibited content, and remain visually quiet behind HTML controls. Keep the CSS fallback active so the page remains complete if either image is blocked.

- [ ] **Step 4: Integrate only after visual inspection.**

  Add a responsive `<picture>` or CSS background layer with `aria-hidden`/empty alt semantics and lazy loading. Do not use the image to convey seat state. Run the seating page test and `npm run build` to verify asset resolution.

- [ ] **Step 5: Commit the asset slice.**

  Run `git add docs/asset-prompts.md public/generated/seating-atmosphere.png public/generated/seating-atmosphere-mobile.png src/features/seating/pages` and `git commit -m "feat: add seating story atmosphere"`.

### Task 8: Integrate, update the development log, and run the quality gate

**Files:**

- Modify `development-task.md` with concise evidence entries for the completed guest-facing slices and the exact next task/open risk.
- Modify existing route/e2e tests only where the new accessible copy or explicit scanner action requires updated assertions.
- Do not modify organizer `/admin` or development `/playground` files.

- [ ] **Step 1: Update route and resilience tests.**

  Extend `e2e/routes.spec.ts`, `e2e/invitation.spec.ts`, `e2e/seats.spec.ts`, `e2e/profile.spec.ts`, `e2e/offline.spec.ts`, and `e2e/resilience.spec.ts` only for behavior introduced by the redesign: page themes/landmarks, envelope open/skip, explicit camera action, manual scanner fallback, reduced-motion stability, blocked-image completeness, and existing RSVP/seat recovery paths.

- [ ] **Step 2: Run the full unit and static quality gate.**

  Run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build`. Record the exit status and any pre-existing warnings in the Development Log; fix all new errors before proceeding.

- [ ] **Step 3: Run guest-flow end-to-end checks.**

  Run `npm run test:e2e`. Confirm the public route matrix, family flow, profile invalid/revoked paths, explicit scanner/manual path, blocked images, offline cache, reduced motion, 320px layout, and axe checks complete without regressions.

- [ ] **Step 4: Inspect the production experience.**

  Start the preview server and inspect `/schedule`, `/venue`, `/privacy`, `/accessibility`, `/offline`, `/rsvp`, a fixture invitation, seats, confirmation, a fixture profile, and `/scan` at desktop, 390px, and 320px. Also inspect with images blocked, reduced motion enabled, keyboard-only navigation, and camera permission denied. Verify the initial bundle does not pull scanner/seat-map code into `/` unnecessarily.

- [ ] **Step 5: Search for unsafe or unfinished material.**

  Run `rg -n "unfinished|placeholder|real child|password|secret|api[_-]?key" src public docs e2e` and review every result. Run `git diff --check`, inspect `git status -sb`, and verify no real personal data or secrets were introduced.

- [ ] **Step 6: Record the handoff.**

  Append the changed files, verification results, remaining device/consent risks, asset paths, and exact next action to the Development Log in `development-task.md`. Do not mark unrelated or policy-gated production tasks complete.

- [ ] **Step 7: Make the final integration decision.**

  After fresh verification evidence, use `superpowers:finishing-a-development-branch` to inspect the branch, present the commit/PR options, and follow the user’s chosen integration path. Do not claim completion before the full quality gate output is available.
