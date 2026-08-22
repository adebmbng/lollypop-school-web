# ThreeUI-Inspired Journey UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the Lollypop Preschool Bandung event faster to browse and act on with a compact ThreeUI-inspired shell, local Explore command surface, indexed home atlas, and consistent guest route workspace.

**Architecture:** Keep React Router, the existing repository/data contracts, and the existing storybook visual language. Add a typed navigation model consumed by the header, command dialog, and home atlas; keep route resolution and authorization in the router/repositories. Extend `GuestPageFrame` with optional metadata/next-step presentation without changing required consumers.

**Tech Stack:** React 19, TypeScript strict mode, React Router 7, CSS Modules, existing Dialog/focus-trap primitive, Vitest + Testing Library, Playwright + axe. No new runtime dependency and no WebGL.

**Spec:** `docs/superpowers/specs/2026-08-22-threeui-inspired-journey-ui-design.md`

## Global Constraints

- Keep TypeScript strict; do not use `any` as an escape hatch.
- Keep event and navigation copy in typed data/configuration, not scattered through components.
- Preserve token privacy: search and navigation never expose invitation/profile tokens, names, RSVP data, or camera state.
- Preserve server-authoritative RSVP, seat, and profile boundaries; this plan changes presentation only.
- Build mobile-first, keep 320px reflow, keyboard access, visible focus, and reduced-motion behavior.
- Keep generated art decorative; HTML/CSS/SVG remains the source of truth for labels, markers, route lines, and actions.
- Do not add Three.js, WebGL, a command-menu dependency, remote fonts, or new generated art.
- Use existing route paths and anchor ids; never invent a second route-resolution system.
- Run focused tests after each slice and the full quality gate before push.

---

### Task 1: Add the typed journey navigation model and search helpers

**Files:**
- Create: `src/content/navigation.ts`
- Create: `src/lib/navigation/filterJourneyNavigation.ts`
- Test: `src/content/navigation.test.ts`
- Test: `src/lib/navigation/filterJourneyNavigation.test.ts`
- Modify: `development-task.md` only after the slice is verified

**Interfaces:**
- `JourneyNavGroupId = 'experience' | 'plan' | 'celebrate'`.
- `JourneyNavItem = { id: string; group: JourneyNavGroupId; label: string; description: string; to: string; keywords: readonly string[]; kind: 'route' | 'anchor' }`.
- `journeyNavGroups: readonly { id: JourneyNavGroupId; label: string; detail: string }[]`.
- `journeyNavigation: readonly JourneyNavItem[]`.
- `filterJourneyNavigation(items, query): readonly JourneyNavItem[]`, preserving source order and returning all items for blank queries.

- [ ] **Step 1: Write the failing tests.**

  In `navigation.test.ts`, assert the three groups exist in order, every item has a non-empty label/description/destination, the five fixture chapter keys appear as `/#chapter-{key}` anchors, and practical destinations include `/schedule`, `/venue`, `/rsvp`, `/scan`, `/privacy`, `/accessibility`, and `/offline`.

  In `filterJourneyNavigation.test.ts`, add tests for blank query, label match, keyword/description match, case-insensitive matching, and no-results behavior:

  ```ts
  it('matches a practical route by label or keyword without changing source order', () => {
    const result = filterJourneyNavigation(journeyNavigation, 'where');
    expect(result.map((item) => item.id)).toEqual(['venue']);
  });
  ```

- [ ] **Step 2: Run the tests and verify red.**

  Run:

  ```bash
  npm test -- src/content/navigation.test.ts src/lib/navigation/filterJourneyNavigation.test.ts
  ```

  Expected: import/module failures because the navigation model and filter helper do not exist yet. Fix only test setup errors; do not add production implementation before observing the intended failure.

- [ ] **Step 3: Implement the minimal typed model and filter.**

  Import `journeyChapters` from `src/content/fixtures/journey.ts` and build the five chapter items from fixture data. Define practical route items as static, fictional-safe copy. Normalize queries with `trim().toLocaleLowerCase()` and match against label, description, and keywords. Do not read from `window`, local storage, repositories, or route params.

- [ ] **Step 4: Run focused checks.**

  Run the two test files, `npm run typecheck`, and `npm run lint`. Expected: all navigation tests pass with no new warnings.

- [ ] **Step 5: Commit the data slice.**

  ```bash
  git add src/content/navigation.ts src/content/navigation.test.ts src/lib/navigation/filterJourneyNavigation.ts src/lib/navigation/filterJourneyNavigation.test.ts
  git commit -m "feat: add typed journey navigation model"
  ```

### Task 2: Build the JourneyHeader and Explore command surface

**Files:**
- Modify: `src/components/layout/JourneyHeader.tsx`
- Modify: `src/components/layout/JourneyHeader.module.css`
- Create: `src/components/layout/JourneyCommandDialog.tsx`
- Create: `src/components/layout/JourneyCommandDialog.module.css`
- Create: `src/components/layout/JourneyCommandDialog.test.tsx`
- Modify: `src/components/feedback/Dialog.module.css` only if the new dialog needs a safe max-width hook; do not alter Dialog behavior
- Modify: `src/app/App.tsx`
- Modify: `src/app/App.css`
- Modify: `src/app/App.test.tsx`

**Interfaces:**
- `JourneyCommandDialogProps = { open: boolean; query: string; onQueryChange: (query: string) => void; onClose: () => void; onNavigate: (item: JourneyNavItem) => void }`.
- `JourneyHeader` owns only disclosure/query/open state and delegates result rendering to `JourneyCommandDialog`.
- `JourneyCommandDialog` renders `journeyNavGroups` and `filterJourneyNavigation(journeyNavigation, query)`; it does not resolve tokens or fetch data.

- [ ] **Step 1: Write failing component tests.**

  Add tests that render the header inside a memory router and assert:

  - the brand link, `Explore` button, and `RSVP` link are present;
  - the command dialog is absent when closed and has `role="dialog"` plus a labelled search input when opened;
  - typing `venue` shows only the Venue result and activating it calls navigation with `/venue`;
  - an unknown query shows a no-results message and a clear button;
  - Escape closes the command dialog and focus returns to Explore;
  - mobile disclosure hides its nav until opened, moves focus to the first link, and Escape returns focus to the menu button;
  - `Ctrl+K`/`Meta+K` opens Explore, while `/` does not intercept typing in an input.

- [ ] **Step 2: Run the tests and verify red.**

  ```bash
  npm test -- src/components/layout/JourneyCommandDialog.test.tsx src/app/App.test.tsx
  ```

  Expected: failures against the current header because Explore, grouped results, and shortcut behavior do not exist.

- [ ] **Step 3: Implement the command dialog.**

  Use the existing `Dialog` primitive. Keep a controlled input with `aria-label="Search the journey"`, a `role="listbox"` result group, stable ids, and an `aria-live="polite"` result count. Keep one active result in local state, move it with ArrowUp/ArrowDown, activate with Enter, and reset the active result when the query changes. Render group labels from `journeyNavGroups`, and use `<Link>`-style navigation callbacks so both routes and hash anchors work.

- [ ] **Step 4: Implement the shell.**

  Refine `JourneyHeader` into a sticky top bar with the grouped links, Explore trigger, and RSVP action. Preserve the existing active route semantics and mobile `hidden` behavior. Add document-level shortcut listeners with cleanup; ignore `/` when the event target is an input, textarea, select, or contenteditable element. Close the command surface on route change and return focus to the trigger.

- [ ] **Step 5: Style the shell mobile-first.**

  Use thin rules, compact metadata, indexed nav labels, the existing cream/ink/coral palette, and a responsive command panel. Keep every control at least 44px, support safe-area insets, use transform/opacity only for optional motion, and expose a static layout under reduced motion. Do not add a permanent rail that reduces the content measure on narrow screens.

- [ ] **Step 6: Run the focused checks.**

  Run the command-dialog/header tests, `npm test -- src/components/feedback/Dialog.test.tsx src/components/layout/JourneyHeader.test.tsx`, `npm run typecheck`, and `npm run lint`.

- [ ] **Step 7: Commit the shell slice.**

  ```bash
  git add src/components/layout src/app/App.tsx src/app/App.css src/app/App.test.tsx
  git commit -m "feat: add journey explore shell"
  ```

### Task 3: Add the indexed JourneyAtlas browse surface

**Files:**
- Create: `src/features/event/sections/JourneyAtlas.tsx`
- Create: `src/features/event/sections/JourneyAtlas.module.css`
- Create: `src/features/event/sections/JourneyAtlas.test.tsx`
- Modify: `src/features/event/pages/HomePage.tsx`
- Modify: `src/features/event/pages/HomePage.module.css`
- Modify: `src/features/event/pages/HomePage.test.tsx`

**Interfaces:**
- `JourneyAtlas` consumes no route params and reads only `journeyChapters` plus `journeyNavigation` items of kind `route`/`anchor`.
- Every chapter card links to `#chapter-{chapter.key}` and every practical card uses the typed route destination.
- The atlas is supplementary; `Hero`, Event Essentials, and the long-form `JourneyChapters` remain in the page order.

- [ ] **Step 1: Write failing tests.**

  Assert the atlas heading, five numbered chapter cards, chapter anchor hrefs, practical card labels for Schedule/Venue/RSVP, and readable card copy. Assert decorative images have empty alt text or meaningful context-specific alt text. Add a home integration assertion that the atlas renders between the hero and the long-form chapter section.

- [ ] **Step 2: Run the tests and verify red.**

  ```bash
  npm test -- src/features/event/sections/JourneyAtlas.test.tsx src/features/event/pages/HomePage.test.tsx
  ```

  Expected: the atlas import/heading assertions fail because the section is not implemented or mounted.

- [ ] **Step 3: Implement the atlas.**

  Build a semantic section with an ordered chapter list and a practical route list. Use existing chapter art as lazy-loaded previews with explicit dimensions and a CSS-only marker fallback. Use `<a>` for same-page anchors and React Router `<Link>` for route destinations. Keep visible route codes (`01 / BEGIN`, `PLAN / 01`, etc.) as presentation metadata, not as the only label.

- [ ] **Step 4: Style responsive browse states.**

  Desktop uses a two-column browse layout: a featured first chapter and a compact list/grid of the other chapters and practical cards. Mobile uses one column with predictable reading order and no horizontal scroll. Add thin rules, active/focus states, bounded hover lift, image-blocked backgrounds, and reduced-motion fallbacks. Do not rely on hover to reveal the card action.

- [ ] **Step 5: Run focused checks.**

  Run the atlas and home tests, `npm run typecheck`, `npm run lint`, and `npm run build`. Confirm the atlas does not become the LCP image and that below-fold art stays lazy.

- [ ] **Step 6: Commit the browse slice.**

  ```bash
  git add src/features/event/sections/JourneyAtlas.* src/features/event/pages/HomePage.*
  git commit -m "feat: add indexed journey atlas"
  ```

### Task 4: Refine the shared guest page workspace

**Files:**
- Modify: `src/components/story/GuestPageFrame.tsx`
- Modify: `src/components/story/GuestPageFrame.module.css`
- Modify: `src/components/story/GuestStory.test.tsx`
- Modify: `src/features/schedule/pages/SchedulePage.tsx`
- Modify: `src/features/event/pages/VenuePage.tsx`
- Modify: `src/features/event/pages/PrivacyPage.tsx`
- Modify: `src/features/event/pages/AccessibilityPage.tsx`
- Modify: `src/features/event/pages/OfflinePage.tsx`
- Modify: `src/features/invitation/pages/RsvpEntryPage.tsx`
- Modify: `src/features/invitation/pages/InvitationPage.tsx`
- Modify: `src/features/invitation/pages/RsvpPage.tsx`
- Modify: `src/features/seating/pages/SeatsPage.tsx`
- Modify: `src/features/invitation/pages/ConfirmationPage.tsx`
- Modify: `src/features/profile/pages/GraduateProfilePage.tsx`
- Modify: `src/features/profile/pages/ScannerPage.tsx`

**Interfaces:**
- Extend `GuestPageFrameProps` with optional `routeCode?: string`, `routeLabel?: string`, and `nextStep?: ReactNode`; required `theme`, `children`, and `ariaLabelledBy` behavior remain unchanged.
- `GuestPageFrame` renders metadata as text before children and the optional next step after children; it never changes token state, headings, or repository calls.

- [ ] **Step 1: Write failing shared/frame tests.**

  Extend `GuestStory.test.tsx` to assert route code/label output, next-step link output, absent metadata when props are omitted, and reduced-motion-safe class hooks. Keep the existing `data-route-theme` and heading assertions.

- [ ] **Step 2: Run the tests and verify red.**

  ```bash
  npm test -- src/components/story/GuestStory.test.tsx
  ```

  Expected: the new optional prop assertions fail because the frame does not render them.

- [ ] **Step 3: Implement the optional workspace framing.**

  Add a compact metadata row that reads like an indexed content pane (`EVENT / 01`, `PLAN / 02`, etc.) and a normal-flow next-step handoff. Keep the frame's theme CSS variables and art layering. Use `aria-hidden` only for decorative rules; route metadata must remain in the accessibility tree.

- [ ] **Step 4: Apply metadata to representative routes.**

  Add route codes/labels and useful next steps without changing page headings, data states, links, or token-gated semantics. Examples: Schedule → Venue, Venue → RSVP, Privacy → Accessibility, Invitation → RSVP, RSVP → Seats/Confirmation, Profile → Privacy, Scanner → manual code/profile entry. Do not add next-step UI to an error state unless the existing recovery action already exists.

- [ ] **Step 5: Style route workspace states.**

  Keep content readable at 320px and 200% zoom, preserve route-specific tones, and use CSS-only index rules. Ensure loading, error, offline, invalid, revoked, and conflict states remain visually distinct and useful without art or motion.

- [ ] **Step 6: Run focused checks.**

  Run `npm test -- src/components/story/GuestStory.test.tsx src/features/event/pages src/features/schedule/pages src/features/invitation/pages src/features/seating/pages src/features/profile/pages`, `npm run typecheck`, and `npm run lint`. Fix any changed heading/locator expectations without weakening semantics.

- [ ] **Step 7: Commit the workspace slice.**

  ```bash
  git add src/components/story src/features/event/pages src/features/schedule/pages src/features/invitation/pages src/features/seating/pages src/features/profile/pages
  git commit -m "feat: refine guest route workspace"
  ```

### Task 5: Add browser coverage and perform integration hardening

**Files:**
- Modify: `e2e/smoke.spec.ts`
- Modify: `e2e/routes.spec.ts`
- Modify: `e2e/resilience.spec.ts`
- Modify: `e2e/axe-helper.ts` only if the existing helper needs a stable shell locator
- Create: `e2e/journey-shell.spec.ts`
- Modify: `src/features/event/sections/JourneyAtlas.test.tsx` or shell tests only for behavior discovered during browser verification
- Modify: `docs/motion-inventory.md` if any new optional motion is added

**Interfaces:**
- Browser tests use public fixture routes only and never log or assert raw invitation/profile tokens.
- The command surface must be testable with visible labels, not implementation classes.

- [ ] **Step 1: Write failing browser tests.**

  Add Playwright scenarios for desktop shell/atlas, mobile menu, Explore search and keyboard activation, image-blocked atlas, reduced-motion shell, and public-route axe. Use a viewport of 390×844 for mobile and a desktop viewport already supported by the config.

- [ ] **Step 2: Run the new browser tests and verify red.**

  ```bash
  npm run test:e2e -- e2e/journey-shell.spec.ts
  ```

  Expected: failures only for the new shell/atlas selectors or behavior before integration is complete.

- [ ] **Step 3: Implement integration fixes.**

  Fix route-focus, scroll-margin, active link, dialog focus return, hash navigation, image-blocked layout, and reduced-motion issues at their source. Do not relax axe assertions or add arbitrary timeouts; wait on visible accessible states.

- [ ] **Step 4: Run the full browser suite.**

  ```bash
  npm run test:e2e
  ```

  Expected: existing invitation, RSVP, seats, profile, scanner, offline, resilience, and axe flows remain green alongside the new shell coverage.

- [ ] **Step 5: Commit browser coverage.**

  ```bash
  git add e2e
  git commit -m "test: cover threeui-inspired journey shell"
  ```

### Task 6: Final quality gate, review, and handoff

**Files:**
- Modify: `development-task.md` Section 18 checkboxes and Development Log
- Modify: `asset-register.md` only if an existing asset usage changes
- No source changes are expected unless verification finds a concrete defect.

- [ ] **Step 1: Inspect the final diff and run repository searches.**

  Run:

  ```bash
  git diff --check
  rg -n "TODO|FIXME|lorem|TBD|three\.js|threejs|WebGL|raw token|camera frame" src e2e docs/superpowers/specs/2026-08-22-threeui-inspired-journey-ui-design.md
  ```

  Confirm no new placeholder copy, raw token output, camera behavior, or forbidden runtime dependency was introduced.

- [ ] **Step 2: Run the complete quality gate.**

  ```bash
  npm run lint
  npm run typecheck
  npm run test
  npm run build
  npm run test:e2e
  npm run format:check
  npm audit --omit=dev
  ```

  Record exact pass counts and any pre-existing warning-only output. The build must retain route chunks and keep the command/atlas code on the lightweight public path without loading camera or QR modules.

- [ ] **Step 3: Perform a visual/browser review.**

  Inspect desktop, 390px mobile, 320px mobile, reduced motion, images blocked, keyboard-only Explore flow, and 200% zoom. Check that the shell never hides essential logistics, route content remains readable, and every new action has a visible focus state.

- [ ] **Step 4: Request a code review subagent and act on findings.**

  Provide the reviewer the base SHA, final SHA, spec path, and the full quality-gate output. Fix all Critical/Important findings, then rerun the affected checks.

- [ ] **Step 5: Record completion honestly.**

  Check only the new Phase 7B items that have evidence. Append a Development Log entry with files changed, commands/results, decisions, open hardware/organizer blockers, and the next task (if any).

- [ ] **Step 6: Commit the handoff and push.**

  ```bash
  git add development-task.md asset-register.md
  git commit -m "docs: record journey ui revamp verification"
  git push -u origin feat/threeui-inspired-journey-ui
  ```

  Verify the remote branch exists with `git ls-remote --heads origin feat/threeui-inspired-journey-ui` before reporting the push.
