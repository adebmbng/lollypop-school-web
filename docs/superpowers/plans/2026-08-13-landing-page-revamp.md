# Landing Page Revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task with verification checkpoints.

**Goal:** Revamp the public `/` route into a richer, more animated Journey to Tomorrow storybook while preserving its typed event content, accessibility, privacy, and performance constraints.

**Architecture:** Add a small `JourneyIndex` section for accessible chapter navigation, deepen the existing Hero and JourneyChapters compositions with CSS-only visual treatment and progressive motion, and wrap the home route in a page-level visual shell with a closing RSVP invitation. Reuse the current motion hooks and generated assets; do not add a runtime animation dependency.

**Tech Stack:** React, TypeScript strict mode, CSS Modules, inline SVG, Vitest + Testing Library, Playwright.

## Global Constraints

- Use existing typed event/configuration data; do not scatter production content through components.
- Do not invent real child names, photos, birthdays, aspirations, parent details, invitation tokens, or attendance data.
- Keep generated art decorative: no text, logo, QR code, or critical UI in image assets.
- Respect `prefers-reduced-motion`, Save-Data, low-memory, and low-core fallbacks.
- Keep the initial route dependency-light and avoid new animation packages.
- Preserve semantic HTML, keyboard access, visible focus, readable contrast, and image-blocked resilience.

## Files and responsibilities

- Create `src/features/event/sections/JourneyIndex.tsx` and `.module.css` for the five-step accessible chapter index.
- Create `src/features/event/sections/JourneyIndex.test.tsx` for navigation semantics and labels.
- Modify `src/features/event/pages/HomePage.tsx` and create `HomePage.module.css` for page-level composition and the closing RSVP moment.
- Modify `src/features/event/sections/Hero.tsx`, `.module.css`, and `Hero.test.tsx` for the richer opening scene and semantic event seal.
- Modify `src/features/event/sections/JourneyChapters.tsx`, `.module.css`, and `JourneyChapters.test.tsx` for chapter markers, tonal panels, and route-line decoration.
- Modify `src/features/event/sections/EventEssentials.module.css`, `SchedulePreview.module.css`, and `VenueSection.module.css` for stronger section surfaces without changing data contracts.
- Create `docs/asset-prompts.md` with reproducible prompts for all runtime visual assets used by this direction.
- Append the verified work to `development-task.md` under the Development Log.

### Task 1: Add the accessible journey index

**Files:**

- Create: `src/features/event/sections/JourneyIndex.tsx`
- Create: `src/features/event/sections/JourneyIndex.module.css`
- Test: `src/features/event/sections/JourneyIndex.test.tsx`

**Interfaces:**

- Consumes the existing `journeyChapters` fixture.
- Produces a `<nav aria-label="Journey chapters">` containing five links to `#chapter-{key}`.

- [ ] **Step 1: Write the failing test**

```tsx
import { renderWithProviders, screen } from '@/test/render';
import { describe, expect, it } from 'vitest';
import { JourneyIndex } from './JourneyIndex';

describe('JourneyIndex', () => {
  it('renders an accessible link for every journey chapter', () => {
    renderWithProviders(<JourneyIndex />);
    const navigation = screen.getByRole('navigation', { name: 'Journey chapters' });
    expect(navigation).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(5);
    expect(screen.getByRole('link', { name: /Wonder.*A tiny beginning/i })).toHaveAttribute(
      'href',
      '#chapter-wonder',
    );
    expect(screen.getByRole('link', { name: /Possibility.*The dream ahead/i })).toHaveAttribute(
      'href',
      '#chapter-possibility',
    );
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- src/features/event/sections/JourneyIndex.test.tsx`

Expected: FAIL because `JourneyIndex` does not exist yet.

- [ ] **Step 3: Write the minimal implementation**

Render the fixture as a semantic navigation list. Use `aria-current` only for the first visual marker if a current state is needed; do not add scroll state or a scroll hijack. Add the route line as an `aria-hidden` SVG/CSS decoration.

- [ ] **Step 4: Add visual styling and run the test**

Use a compact horizontal track on screens at least 720px wide and a touch-scrollable list on smaller screens. Keep each link at least 44px tall, preserve focus outlines, and keep the label readable when CSS animation is disabled.

Run: `npm test -- src/features/event/sections/JourneyIndex.test.tsx`

Expected: PASS.

### Task 2: Revamp the hero scene

**Files:**

- Modify: `src/features/event/sections/Hero.tsx`
- Modify: `src/features/event/sections/Hero.module.css`
- Modify: `src/features/event/sections/Hero.test.tsx`

**Interfaces:**

- Keep `Hero({ event }: { event: Event })` unchanged.
- Keep the existing asset paths and motion hooks unchanged.

- [ ] **Step 1: Extend the failing test**

Add assertions that the hero exposes an event seal label, a “Begin the journey” cue, and the existing two action links. The new labels must be plain HTML text, not image content.

- [ ] **Step 2: Run the hero test to verify the new assertions fail**

Run: `npm test -- src/features/event/sections/Hero.test.tsx`

Expected: FAIL on the new semantic elements.

- [ ] **Step 3: Implement the hero markup**

Add a small decorative/semantic seal for the class year and a down-page anchor cue targeting `#journey-heading`. Keep the event date, time, and venue in the existing definition list. Keep decorative scene layers `aria-hidden`.

- [ ] **Step 4: Implement the visual treatment**

Add a warm vignette, an inset editorial frame, staggered content entry, animated seal orbit, enhanced path draw, and a low-contrast gradient transition into the next section. Keep the mobile art above the copy and use the desktop art as a full-bleed background at the existing breakpoint.

- [ ] **Step 5: Run the hero test**

Run: `npm test -- src/features/event/sections/Hero.test.tsx`

Expected: PASS.

### Task 3: Turn chapters into a premium story sequence

**Files:**

- Modify: `src/features/event/sections/JourneyChapters.tsx`
- Modify: `src/features/event/sections/JourneyChapters.module.css`
- Modify: `src/features/event/sections/JourneyChapters.test.tsx`

**Interfaces:**

- Keep `JourneyChapters()` unchanged.
- Add stable `id="chapter-{chapter.key}"` values matching `JourneyIndex` links.

- [ ] **Step 1: Extend the failing test**

Assert that the five chapter items expose stable ids and visible chapter counters (`01 / 05` through `05 / 05`).

- [ ] **Step 2: Run the chapter test to verify it fails**

Run: `npm test -- src/features/event/sections/JourneyChapters.test.tsx`

Expected: FAIL because chapter ids/counters are not present.

- [ ] **Step 3: Implement semantic chapter markers**

Add the id and counter to each chapter’s copy block. Keep the existing art alt text and copy. Use the chapter key only for presentation classes; fixture data remains the content source.

- [ ] **Step 4: Implement the story-sequence styling**

Add a vertical route line on desktop and a light route trace on mobile, tonal background bands per chapter, large translucent chapter numerals, art framing, and a gently floating art halo. Use only transform/opacity for motion and disable the decorative layers under reduced motion.

- [ ] **Step 5: Run chapter tests**

Run: `npm test -- src/features/event/sections/JourneyChapters.test.tsx`

Expected: PASS.

### Task 4: Compose the home route and logistics surfaces

**Files:**

- Modify: `src/features/event/pages/HomePage.tsx`
- Create: `src/features/event/pages/HomePage.module.css`
- Modify: `src/features/event/sections/EventEssentials.module.css`
- Modify: `src/features/event/sections/SchedulePreview.module.css`
- Modify: `src/features/event/sections/VenueSection.module.css`

**Interfaces:**

- Preserve the existing route, event loading/error states, update banner, and section components.
- Insert `JourneyIndex` after `Hero` and wrap the closing RSVP action in the home page visual shell.

- [ ] **Step 1: Write a home composition test**

Render `HomePage` with the event repository mocked to return `eventFixture`; assert the journey navigation and the closing “Your place on the journey” heading are present. Keep loading and error behavior covered by the existing app shell tests.

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- src/features/event/pages/HomePage.test.tsx`

Expected: FAIL because the test file and new composition do not exist.

- [ ] **Step 3: Implement the composition**

Add the new index, a closing invitation section with the existing `/rsvp` link, and CSS classes around the page. Do not change repository selection or event data.

- [ ] **Step 4: Style the logistics handoff**

Use section-level color fields, soft borders, elevated cards, and responsive layout adjustments so the page reads as one continuous journey. Keep text contrast and address readability intact. Maintain the existing external map action and schedule link.

- [ ] **Step 5: Run the focused tests**

Run: `npm test -- src/features/event/pages/HomePage.test.tsx src/features/event/sections/EventEssentials.test.tsx src/features/event/sections/Hero.test.tsx src/features/event/sections/JourneyChapters.test.tsx`

Expected: PASS.

### Task 5: Document the image-generation prompts

**Files:**

- Create: `docs/asset-prompts.md`

- [ ] **Step 1: Write prompt entries for every runtime asset family**

Include prompts for the desktop/mobile hero, five chapter images, decorative sticker pack, sparkle overlay, confetti overlay, arrival atmosphere, paper texture, invitation background, profile stage, QR frame, social preview, and privacy-safe placeholder.

- [ ] **Step 2: Add safety and processing constraints**

State that assets contain no text, logos, QR codes, critical UI, identifiable children, or unapproved real photography. Include transparent-background, crop, format, and art-direction notes.

- [ ] **Step 3: Review the prompt sheet against the runtime asset paths**

Run: `rg -n "generated/" src/features/event src/lib/motion`

Expected: every decorative asset family used by the revamped home route is represented in the prompt sheet.

### Task 6: Update the development log and run the quality gate

**Files:**

- Modify: `development-task.md`

- [ ] **Step 1: Append an honest Development Log entry**

Record the files changed, checks run, use of existing generated assets, and any remaining visual-review risk. Do not check unrelated Section 18 boxes.

- [ ] **Step 2: Run the full quality gate**

Run: `npm run lint`

Run: `npm run typecheck`

Run: `npm run test`

Run: `npm run build`

Run: `npm run test:e2e`

Expected: each command exits 0. If an existing unrelated check fails, record the exact failure and leave the worktree in a diagnosable state.

- [ ] **Step 3: Inspect the route at required states**

Use the dev server and Playwright to inspect desktop, 320px mobile, reduced motion, and blocked-image states. Confirm the hero, journey index, five chapters, logistics, and RSVP action remain readable and navigable.
