# ThreeUI Runtime Journey Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a real, optional Three.js journey renderer and a complete ThreeUI-style `/studio` browse/detail experience to the graduation site.

**Architecture:** Keep the event app and token-gated flows as the source of truth. Add a lazy `journey-studio` feature with typed catalog data, a responsive browse shell, and a detail panel. Put all Three.js object creation behind a small renderer factory and React host that handles WebGL capability, reduced motion, low-power/data-saver gating, viewport/visibility pausing, resize, and disposal. The home hero uses the same host as a decorative progressive enhancement over its current static art.

**Tech Stack:** React 19, TypeScript strict mode, Vite, Three.js from npm, CSS Modules, Vitest + Testing Library, Playwright + axe.

**Spec:** `docs/superpowers/specs/2026-08-22-threeui-runtime-journey-design.md`

## Global Constraints

- Keep event content and student content in typed data/configuration, not scattered through components.
- Never send invitation tokens, graduate tokens, child photos, camera frames, or private repository responses to Three.js.
- Keep the initial route useful without WebGL; static story art and HTML remain the fallback.
- Honor `prefers-reduced-motion`, data-saver, low-power environments, hidden tabs, and off-screen pauses.
- Use native accessible controls with visible focus and 44px touch targets.
- Keep TypeScript strict and do not use `any` as an escape hatch.
- Use existing generated art; do not create a new raster asset unless a visible gap is proven.
- Run focused tests after each task and the full quality gate before handoff.
- Every delegated subagent must use `gpt-5.6-luna` with `reasoning_effort: "max"`.

---

### Task 1: Dependency and capability contract

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Create: `src/lib/three/capabilities.ts`
- Create: `src/lib/three/capabilities.test.ts`
- Modify: `development-task.md`

**Interfaces:**
- Produces `canUseJourneyWebGL(): boolean`, `shouldUseJourneyScene(): boolean`, and `getJourneyPixelRatio(): number` for the React host and renderer.
- `shouldUseJourneyScene()` returns false for reduced motion, low-power/data-saver environments, missing WebGL 2, or a non-browser test environment.

- [ ] **Step 1: Write the failing capability tests**

  Cover a browser with WebGL 2, missing WebGL, `prefers-reduced-motion`, data-saver, low memory, and bounded pixel-ratio selection. Stub only browser capability APIs; assert the returned behavior rather than implementation details.

- [ ] **Step 2: Run the focused tests to verify the baseline fails**

  Run: `npm test -- src/lib/three/capabilities.test.ts`

  Expected: FAIL because the new module and exports do not exist.

- [ ] **Step 3: Install the current compatible runtime and implement the gate**

  Run: `npm install three` and `npm install -D @types/three`.

  Implement capability checks defensively. Reuse `isLowPowerEnvironment` and the existing reduced-motion hook semantics; do not duplicate private data or event configuration.

- [ ] **Step 4: Run focused tests and typecheck**

  Run: `npm test -- src/lib/three/capabilities.test.ts` and `npm run typecheck`.

  Expected: all capability tests pass and TypeScript resolves `three` types.

- [ ] **Step 5: Commit**

  Run: `git add package.json package-lock.json src/lib/three development-task.md && git commit -m "feat: add three runtime capability gate"`.

### Task 2: Typed Studio catalog, filter, and palette utilities

**Files:**
- Create: `src/features/journey-studio/catalog.ts`
- Create: `src/features/journey-studio/catalog.test.ts`
- Create: `src/features/journey-studio/filterCatalog.ts`
- Create: `src/features/journey-studio/filterCatalog.test.ts`
- Create: `src/features/journey-studio/studioTheme.ts`
- Create: `src/features/journey-studio/studioTheme.test.ts`

**Interfaces:**
- Produces `JourneyStudioItem`, `JourneyStudioCategory`, `JourneySceneVariant`, `journeyStudioItems`, `filterJourneyStudioItems(items, query, category)`, and `STUDIO_PALETTES`.
- Catalog items include stable `id`, `category`, `label`, `description`, `keywords`, `variant`, `thumbnail`, `variants`, and `controls` fields. Chapter records derive their copy and art paths from existing typed fixtures.

- [ ] **Step 1: Write failing tests for catalog order and filtering**

  Assert the story order is Wonder, Courage, Curiosity, Celebration, Possibility followed by Schedule, Venue, RSVP, Scan, and Privacy; blank queries preserve order; case-insensitive label/description/keyword matches work; category filters and no-results behavior are deterministic.

- [ ] **Step 2: Run the focused tests to verify failure**

  Run: `npm test -- src/features/journey-studio/catalog.test.ts src/features/journey-studio/filterCatalog.test.ts src/features/journey-studio/studioTheme.test.ts`

  Expected: FAIL on missing modules.

- [ ] **Step 3: Implement the typed model and pure helpers**

  Use `journeyChapters` as the single story source. Define practical items with public route destinations only. Normalize search with `trim().toLocaleLowerCase()` and match label, description, or keywords without reordering. Implement local palette validation, cycling, and storage keys with safe storage fallbacks.

- [ ] **Step 4: Run focused tests and typecheck**

  Run: `npm test -- src/features/journey-studio/catalog.test.ts src/features/journey-studio/filterCatalog.test.ts src/features/journey-studio/studioTheme.test.ts` and `npm run typecheck`.

- [ ] **Step 5: Commit**

  Run: `git add src/features/journey-studio/catalog.ts src/features/journey-studio/catalog.test.ts src/features/journey-studio/filterCatalog.ts src/features/journey-studio/filterCatalog.test.ts src/features/journey-studio/studioTheme.ts src/features/journey-studio/studioTheme.test.ts && git commit -m "feat: add typed journey studio catalog"`.

### Task 3: Journey renderer factory

**Files:**
- Create: `src/features/journey-studio/three/journeySceneRenderer.ts`
- Create: `src/features/journey-studio/three/journeySceneRenderer.test.ts`

**Interfaces:**
- Consumes `JourneySceneOptions` from `catalog.ts` and `getJourneyPixelRatio()` from Task 1.
- Produces `createJourneySceneRenderer(canvas, getOptions): JourneySceneRenderer` with `resize`, `render`, and `dispose` methods.

- [ ] **Step 1: Write failing pure contract tests**

  Test variant color/config mapping, clamped speed/density/orbit values, deterministic particle seed output, and renderer contract typing through a fake canvas object. The tests must not require a real GPU.

- [ ] **Step 2: Run tests to verify the expected baseline failure**

  Run: `npm test -- src/features/journey-studio/three/journeySceneRenderer.test.ts`

  Expected: FAIL because the renderer module is missing.

- [ ] **Step 3: Implement the bounded renderer**

  Create a transparent `THREE.WebGLRenderer` using WebGL 2-compatible defaults, `powerPreference: 'low-power'`, capped pixel ratio, a perspective camera, a deterministic star `Points` field, a `TubeGeometry` journey ribbon, five node meshes, and a portal ring. Use `MeshBasicMaterial`/`PointsMaterial` to avoid unnecessary texture or asset loading. Let `render(now)` update rotation from normalized options; `dispose()` releases every geometry, material, and renderer. Do not start an animation loop in this factory.

- [ ] **Step 4: Run focused tests and build check**

  Run: `npm test -- src/features/journey-studio/three/journeySceneRenderer.test.ts`, `npm run typecheck`, and `npm run build`.

- [ ] **Step 5: Commit**

  Run: `git add src/features/journey-studio/three && git commit -m "feat: add journey three scene renderer"`.

### Task 4: React scene host and home integration

**Files:**
- Create: `src/features/journey-studio/three/JourneyThreeScene.tsx`
- Create: `src/features/journey-studio/three/JourneyThreeScene.module.css`
- Create: `src/features/journey-studio/three/JourneyThreeScene.test.tsx`
- Modify: `src/features/event/sections/Hero.tsx`
- Modify: `src/features/event/sections/Hero.module.css`
- Modify: `src/features/event/sections/Hero.test.tsx`

**Interfaces:**
- `JourneyThreeScene` accepts `variant`, `speed`, `density`, `orbitScale`, `interactive`, and `label` props.
- The host renders a `canvas` only after capability/visibility gates allow it; its parent retains the static image and content.

- [ ] **Step 1: Write failing host tests**

  Cover static fallback in reduced motion and low-power modes, accessible label adjacency, lazy mount after intersection, and disposal when unmounted. Mock the renderer factory at the module boundary, not Three.js internals.

- [ ] **Step 2: Run focused tests to verify failure**

  Run: `npm test -- src/features/journey-studio/three/JourneyThreeScene.test.tsx src/features/event/sections/Hero.test.tsx`

  Expected: FAIL because the host and hero integration do not exist.

- [ ] **Step 3: Implement the host lifecycle**

  Use `IntersectionObserver`, `ResizeObserver`, `visibilitychange`, `requestIdleCallback` with `setTimeout` fallback, and `matchMedia` listeners. Start one `requestAnimationFrame` loop only for enhanced motion and visible hosts. Render one frame for a static-capable scene; stop and dispose on every exit path. Pointer movement changes only renderer options/rotation when `interactive` is true and motion is allowed.

- [ ] **Step 4: Integrate the lazy host behind Hero’s existing art**

  Load the Three scene through a dynamic import with a Suspense fallback. Keep the image `picture` and all Hero HTML unchanged in the accessible tree. Add `data-journey-scene` markers for browser assertions and use the scene only as decorative background.

- [ ] **Step 5: Run focused tests**

  Run: `npm test -- src/features/journey-studio/three/JourneyThreeScene.test.tsx src/features/event/sections/Hero.test.tsx`, `npm run typecheck`, and `npm run lint`.

- [ ] **Step 6: Commit**

  Run: `git add src/features/journey-studio/three src/features/event/sections/Hero.tsx src/features/event/sections/Hero.module.css src/features/event/sections/Hero.test.tsx && git commit -m "feat: layer lazy three journey scene into hero"`.

### Task 5: ThreeUI-style Studio shell

**Files:**
- Create: `src/features/journey-studio/pages/JourneyStudioPage.tsx`
- Create: `src/features/journey-studio/pages/JourneyStudioPage.module.css`
- Create: `src/features/journey-studio/pages/JourneyStudioPage.test.tsx`
- Create: `src/features/journey-studio/components/StudioSidebar.tsx`
- Create: `src/features/journey-studio/components/StudioSidebar.module.css`
- Create: `src/features/journey-studio/components/StudioBrowse.tsx`
- Create: `src/features/journey-studio/components/StudioBrowse.module.css`
- Modify: `src/app/router.tsx`
- Modify: `src/content/navigation.ts`
- Modify: `src/components/layout/JourneyHeader.tsx`
- Modify: `src/components/layout/JourneyHeader.module.css`

**Interfaces:**
- `JourneyStudioPage` owns selected item, search query, category, palette, and mobile rail state.
- `StudioSidebar` consumes catalog items and emits browse/select/search/theme actions.
- `StudioBrowse` consumes filtered typed items and emits item selection.

- [ ] **Step 1: Write failing Studio tests**

  Assert `/studio` renders the browse heading, rail groups, item cards, category filters, empty state, mobile menu control, and navigation link. Assert clicking a card selects it without token resolution.

- [ ] **Step 2: Run focused tests to verify failure**

  Run: `npm test -- src/features/journey-studio/pages/JourneyStudioPage.test.tsx`

  Expected: FAIL because the route and feature components do not exist.

- [ ] **Step 3: Implement the responsive shell**

  Match ThreeUI’s compact application shell: sticky top bar, narrow rail, grouped navigation, scan-friendly browse heading, search field, filter chips, dense responsive cards, and a mobile drawer with scrim/focus return. Keep the design in event colors with a dark Night default and Paper/Moss palette variants.

- [ ] **Step 4: Add route/discoverability wiring**

  Add `/studio` to the public router and typed navigation. Add a `Studio` link to the public header without displacing RSVP. Add the destination to the existing Explore command surface.

- [ ] **Step 5: Run tests and responsive type/lint checks**

  Run: `npm test -- src/features/journey-studio/pages/JourneyStudioPage.test.tsx src/components/layout/JourneyHeader.test.tsx src/components/layout/JourneyCommandDialog.test.tsx`, `npm run typecheck`, and `npm run lint`.

- [ ] **Step 6: Commit**

  Run: `git add src/features/journey-studio/pages src/features/journey-studio/components src/app/router.tsx src/content/navigation.ts src/components/layout/JourneyHeader.tsx src/components/layout/JourneyHeader.module.css && git commit -m "feat: add journey studio browse shell"`.

### Task 6: Studio detail preview, variants, controls, and tabs

**Files:**
- Create: `src/features/journey-studio/components/StudioDetail.tsx`
- Create: `src/features/journey-studio/components/StudioDetail.module.css`
- Create: `src/features/journey-studio/components/StudioControls.tsx`
- Create: `src/features/journey-studio/components/StudioControls.module.css`
- Create: `src/features/journey-studio/components/StudioDetail.test.tsx`
- Modify: `src/features/journey-studio/pages/JourneyStudioPage.tsx`

**Interfaces:**
- `StudioDetail` consumes the selected `JourneyStudioItem`, active variant, and option state; it renders a lazy `JourneyThreeScene` and emits variant/option changes.
- `StudioControls` exposes native range inputs for speed, density, and orbit scale with visible values and reset action.

- [ ] **Step 1: Write failing detail tests**

  Assert preview heading, variant selection, `aria-valuenow` controls, reset behavior, Experience/Renderer/Accessibility tabs, and visible static copy alongside the canvas.

- [ ] **Step 2: Run focused tests to verify failure**

  Run: `npm test -- src/features/journey-studio/components/StudioDetail.test.tsx`

  Expected: FAIL because the detail components do not exist.

- [ ] **Step 3: Implement the documentation-style detail panel**

  Use a two-column desktop composition and normal-flow mobile composition. Variants are buttons with `aria-pressed`; controls are controlled inputs with 44px tracks/handles; tabs use a small local tablist and keep all content reachable by keyboard. The Renderer tab describes the current scene contract without exposing source files or private data.

- [ ] **Step 4: Integrate theme and search shortcuts**

  Persist the local palette with safe storage reads. Add `Ctrl/⌘K`, `/` outside editable fields, Escape close, arrow-key result navigation, and focus restoration inside Studio. Use the existing Explore dialog pattern as a reference but keep Studio search local and route-safe.

- [ ] **Step 5: Run focused tests and build**

  Run: `npm test -- src/features/journey-studio/components/StudioDetail.test.tsx src/features/journey-studio/pages/JourneyStudioPage.test.tsx`, `npm run typecheck`, `npm run build`.

- [ ] **Step 6: Commit**

  Run: `git add src/features/journey-studio/components src/features/journey-studio/pages/JourneyStudioPage.tsx && git commit -m "feat: add journey studio live detail controls"`.

### Task 7: Browser coverage and documentation handoff

**Files:**
- Create or modify: `e2e/journey-studio.spec.ts`
- Modify: `e2e/journey-shell.spec.ts`
- Modify: `development-task.md`
- Modify: `docs/asset-prompts.md` only if a new asset is actually required

- [ ] **Step 1: Add failing browser assertions**

  Cover `/studio` browse/filter/search/detail/variant/control/theme/mobile flows, `/` hero content with WebGL fallback marker, blocked images, reduced motion, and serious/critical axe checks.

- [ ] **Step 2: Run the focused browser slice and observe failure**

  Run: `npm run test:e2e -- e2e/journey-studio.spec.ts e2e/journey-shell.spec.ts`.

  Expected: FAIL until the route and markers exist.

- [ ] **Step 3: Make the browser suite deterministic**

  Keep tests token-free and fixture-backed. Mock or detect the actual renderer state instead of assuming a GPU; assert the fallback and accessible event content regardless of WebGL availability. Use one worker if the repository’s existing fixture behavior requires it.

- [ ] **Step 4: Run the browser slice and update the Development Log**

  Record changed files, red/green evidence, any renderer limitations, and the exact next task. Only mark the new Phase 7C checkboxes after commands pass.

- [ ] **Step 5: Commit**

  Run: `git add e2e/journey-studio.spec.ts e2e/journey-shell.spec.ts development-task.md && git commit -m "test: cover journey studio browser flows"`.

### Task 8: Review, quality gate, and push

**Files:**
- No planned source changes; fixes may touch the files identified by review.

- [ ] **Step 1: Request a Luna-max code review**

  Review the complete branch against the design spec, plan, privacy constraints, and runtime lifecycle. Treat missing fallbacks, hidden-tab loops, GPU leaks, inaccessible controls, duplicated event content, or private-data flow as Important or Critical findings.

- [ ] **Step 2: Address review findings with TDD**

  For every valid finding, write or strengthen a failing regression test, make the smallest fix, run the focused test, and request a scoped re-review. Record any ruled-out finding with technical evidence.

- [ ] **Step 3: Run the full quality gate**

  Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:e2e`, `npm audit --omit=dev`, `git diff --check`, and changed-file Prettier checks. Inspect the built route chunk list to confirm the Three.js feature is not bundled into unrelated token routes.

- [ ] **Step 4: Audit the requirements**

  Re-read the spec and Phase 7C checkboxes. Search for unfinished-marker/placeholder text, raw tokens in the Studio, duplicated chapter headings, unhandled `any`, and unbounded animation loops. Record open real-device/low-power risks honestly.

- [ ] **Step 5: Commit documentation and push**

  Run: `git add . && git commit -m "docs: record threeui runtime journey handoff"` if the audit changes the log, then `git push -u origin feat/threeui-runtime-journey`.
