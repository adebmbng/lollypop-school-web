Status: completed

Task: Task 3 — Add the indexed JourneyAtlas browse surface

Branch:
- `feat/threeui-inspired-journey-ui`

Commit SHA(s):
- Task 1/2 baseline referenced by brief: `2181ece`
- Task 3 implementation commit: `86ed927e097ccb90ede2fd2a1148e554ee62f28a` (`86ed927`)

Files changed:
- `src/features/event/sections/JourneyAtlas.tsx`
- `src/features/event/sections/JourneyAtlas.module.css`
- `src/features/event/sections/JourneyAtlas.test.tsx`
- `src/features/event/pages/HomePage.tsx`
- `src/features/event/pages/HomePage.test.tsx`

What changed:
- Added a new semantic `JourneyAtlas` home section between the existing hero/index area and the long-form `JourneyChapters` section.
- Reused `journeyChapters` plus the typed `journeyNavigation` model to render five chapter anchor cards and three practical route cards for Schedule, Venue, and RSVP.
- Kept same-page chapter jumps on normal HTML anchors and public-route actions on React Router `Link`.
- Used existing chapter art only, with explicit dimensions, `loading="lazy"`, and text-first card bodies that remain useful with images blocked.
- Preserved the existing hero, JourneyIndex, long-form chapter anchors/content, Event Essentials, route paths, and privacy boundaries.

Red/green TDD evidence:

Red:
- Added failing tests in:
  - `src/features/event/sections/JourneyAtlas.test.tsx`
  - `src/features/event/pages/HomePage.test.tsx`
- Ran:
  - `npm test -- src/features/event/sections/JourneyAtlas.test.tsx src/features/event/pages/HomePage.test.tsx`
- Observed intended failures:
  - unresolved import for `./JourneyAtlas`
  - missing “Browse the journey atlas” heading in `HomePage`

Green:
- Implemented the smallest semantic atlas and mounted it on `HomePage`.
- Re-ran:
  - `npm test -- src/features/event/sections/JourneyAtlas.test.tsx src/features/event/pages/HomePage.test.tsx`
- Result:
  - 2 files passed
  - 4 tests passed

Verification:
- `npm test -- src/features/event/sections/JourneyAtlas.test.tsx src/features/event/pages/HomePage.test.tsx` — passed
- `npm run typecheck` — passed
- `npm run lint` — passed with existing repository warning-only output (no new atlas warnings)
- `npm run build` — passed
- `git diff --check` — passed before commit

Responsive/accessibility decisions:
- Mobile-first single-column reading order with no horizontal scroll.
- Desktop two-column atlas with the first chapter featured and the remaining cards compacted into a predictable grid.
- Actions stay visible in every card; no hover-only affordances.
- Added visible focus styling on chapter and practical cards.
- Kept chapter imagery meaningful with fixture alt text and left decorative markers `aria-hidden`.
- Practical cards remain text-first so the atlas is still readable when images are blocked.
- Reduced-motion handling removes the hover lift transition.

Performance notes:
- Atlas chapter previews are explicitly lazy-loaded, so the hero remains the only high-priority home image.
- No new dependencies, WebGL, camera behavior, or generated assets were introduced.

Concerns / follow-up:
- This slice does not include the broader browser-level responsive, image-blocked, reduced-motion, keyboard, or axe audit planned for later ThreeUI shell tasks.
- `HomePage.module.css` did not need changes for this slice; the browse-surface layout is fully contained within the new section styles.

---

Fix round 1

Status: completed

Review items handled:
- Removed duplicated atlas metadata from `JourneyAtlas.tsx` by moving visible atlas codes/action labels into the typed navigation source model in `src/content/navigation.ts`.
- Removed the local anchor rewrite rule; chapter cards now use the canonical `item.to` value directly.
- Added a clear `.card:active` pressed state in `JourneyAtlas.module.css` with border/background/box-shadow feedback that does not rely only on motion.
- Relaxed the alt-coverage test to allow either decorative empty alt text or the fixture’s meaningful alt text, while still requiring at least one meaningful contextual alt.

Fix commit SHA:
- `c0f2897` — `fix: align journey atlas with navigation model`

Files changed in fix round:
- `src/content/navigation.ts`
- `src/features/event/sections/JourneyAtlas.tsx`
- `src/features/event/sections/JourneyAtlas.module.css`
- `src/features/event/sections/JourneyAtlas.test.tsx`

Red/green TDD evidence:

Red:
- Adjusted focused tests first in `src/features/event/sections/JourneyAtlas.test.tsx`.
- Ran:
  - `npm test -- src/features/event/sections/JourneyAtlas.test.tsx src/features/event/pages/HomePage.test.tsx`
- Observed intended failures:
  - chapter links still rendered `#chapter-*` instead of the canonical `/#chapter-*` navigation destination
  - stylesheet had no `.card:active` pressed state
  - atlas metadata was still local to `JourneyAtlas.tsx`, so the new navigation-driven assertions could not pass

Green:
- Re-ran:
  - `npm test -- src/features/event/sections/JourneyAtlas.test.tsx src/features/event/pages/HomePage.test.tsx`
- Exact output:
  - `Test Files  2 passed (2)`
  - `Tests  5 passed (5)`

Verification:
- `npm test -- src/features/event/sections/JourneyAtlas.test.tsx src/features/event/pages/HomePage.test.tsx`
  - `Test Files  2 passed (2)`
  - `Tests  5 passed (5)`
- `npm run typecheck`
  - passed (`tsc -b`)
- `npm run lint`
  - passed with existing repository warning-only output
  - warnings remained in existing files outside this slice (`scripts/generate-qr-test-cards.mjs`, `supabase/tests/rls/backend-harness.mjs`, `supabase/tests/seed-remote.mjs`, `src/test/render.tsx`, `src/app/error-boundary.tsx`, `src/components/feedback/toast.tsx`)
- `npm run build`
  - passed
  - exact build result included:
    - `✓ built in 3.31s`
    - `PWA v1.3.0`
    - unresolved runtime font references remained unchanged:
      - `/fonts/fraunces-variable.woff2`
      - `/fonts/manrope-variable.woff2`

Responsive/accessibility notes:
- Canonical chapter anchors remain ordinary HTML links, now sourced directly from the typed navigation model.
- Practical route cards still use router links, but their visible atlas codes and action labels now come from the shared typed source instead of local arrays.
- The new pressed state adds tactile feedback for touch/pointer activation without depending on transform-only motion.

---

Fix round 2

Status: completed

Review item handled:
- Updated `JourneyAtlas.test.tsx` so the atlas image-alt assertion inspects the rendered `<img>` elements directly via the render container instead of `screen.getAllByRole('img')`, which excludes decorative `alt=""` images from role queries.

Fix scope:
- Test-only. No production component or stylesheet changes were needed because the current atlas rendering already satisfies the spec once the assertion inspects the actual rendered images.

Files changed in fix round:
- `src/features/event/sections/JourneyAtlas.test.tsx`

Red/green TDD evidence:
- Adjusted the focused atlas image test first to query the rendered `img` elements directly, keep the exact five-image requirement, allow only `''` or the fixture alt per image, and retain the at-least-one-meaningful-alt check.
- Ran:
  - `npm test -- src/features/event/sections/JourneyAtlas.test.tsx src/features/event/pages/HomePage.test.tsx`
- Result:
  - `Test Files  2 passed (2)`
  - `Tests  5 passed (5)`
- Outcome:
  - The corrected assertion stayed green, confirming no production implementation change was required for this review item.

Verification:
- `npm test -- src/features/event/sections/JourneyAtlas.test.tsx src/features/event/pages/HomePage.test.tsx`
  - `Test Files  2 passed (2)`
  - `Tests  5 passed (5)`
- `npm run typecheck`
  - passed (`tsc -b`)
- `npm run lint`
  - passed with existing repository warning-only output
- `npm run build`
  - passed
  - exact build result included:
    - `✓ built in 3.79s`
    - `PWA v1.3.0`
    - unresolved runtime font references remained unchanged:
      - `/fonts/fraunces-variable.woff2`
      - `/fonts/manrope-variable.woff2`
