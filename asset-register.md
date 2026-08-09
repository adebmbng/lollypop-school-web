# Generated asset register

Tracked generated artwork delivered by the design pipeline. All rasters ship as
**AVIF + WebP + PNG** (PNG is the fallback). Every asset card lists the primary
use, dimensions, and the component that consumes it.

## Public journey art

| Asset prefix               | Context                                 | Dimensions (W×H) | Consumed by           |
| -------------------------- | --------------------------------------- | ---------------- | --------------------- |
| `hero-journey-desktop`     | Landing hero (desktop art direction)    | 1672×941         | `Hero.tsx`            |
| `hero-journey-mobile`      | Landing hero (mobile art direction)     | 1122×1402        | `Hero.tsx`            |
| `chapter-01-beginning`     | Journey chapter — Wonder                | 1122×1402        | `JourneyChapters.tsx` |
| `chapter-02-first-steps`   | Journey chapter — Courage               | 1122×1402        | `JourneyChapters.tsx` |
| `chapter-03-discovery`     | Journey chapter — Curiosity             | 1536×1024        | `JourneyChapters.tsx` |
| `chapter-04-graduation`    | Journey chapter — Celebration           | 1672×941         | `JourneyChapters.tsx` |
| `chapter-05-dreams`        | Journey chapter — Possibility (desktop) | 1915×821         | `JourneyChapters.tsx` |
| `chapter-05-dreams-mobile` | Journey chapter — Possibility (mobile)  | 1122×1402        | `JourneyChapters.tsx` |
| `paper-texture`            | Whole-page grain/paper overlay          | 1254×1254        | global.css (texture)  |
| `style-anchor`             | Design reference anchor                 | 1254×1254        | design only           |

## Later phases / generated pending consuming feature

| Asset prefix          | Planned context                   | Status         |
| --------------------- | --------------------------------- | -------------- |
| `profile-stage`       | Graduate profile stage background | Generated; Phase 5 consumer pending |
| `profile-placeholder` | Graduate profile art placeholder  | Generated; Phase 5 consumer pending |
| `invitation-card`     | Invitation visual                 | Generated; Phase 3 consumer pending |
| `qr-keepsake-frame`   | Keepsake QR frame                 | Generated; Phase 5 consumer pending |
| `sticker-sheet`       | Sticker sheet visual              | Generated; Phase 5 consumer pending |
| `og-event`            | Social share image (1200×630)     | Generated; public metadata consumer |

## Conventions

- **Hero** (LCP): AVIF → WebP → PNG, explicit `width`/`height`, `fetchpriority="high"`, `decoding="async"`.
- **Chapters** (below the fold): same sources, `loading="lazy"`, `decoding="async"`, explicit `width`/`height` to prevent CLS.
- **Placeholders**: attractive generated art is used as approved-pending; swap after organizer approval.
- **PNG hardening**: real 192/512 PNG app icons are a Phase 9 item (SVG icons used in the manifest today).
