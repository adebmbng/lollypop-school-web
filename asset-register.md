# Generated asset register

Tracked generated artwork delivered by the design pipeline. All rasters ship as
**AVIF + WebP + PNG** (PNG is the fallback). Every asset card lists the primary
use, dimensions, and the component that consumes it.

## Public journey art

| Asset prefix               | Context                                 | Dimensions (W×H) | Prompt | Consumed by           |
| -------------------------- | --------------------------------------- | ---------------- | ------ | --------------------- |
| `hero-journey-desktop`     | Landing hero (desktop art direction)    | 1672×941         | B      | `Hero.tsx`            |
| `hero-journey-mobile`      | Landing hero (mobile art direction)     | 1122×1402        | C      | `Hero.tsx`            |
| `chapter-01-beginning`     | Journey chapter — Wonder                | 1122×1402        | D      | `JourneyChapters.tsx` |
| `chapter-02-first-steps`   | Journey chapter — Courage               | 1122×1402        | E      | `JourneyChapters.tsx` |
| `chapter-03-discovery`     | Journey chapter — Curiosity             | 1536×1024        | F      | `JourneyChapters.tsx` |
| `chapter-04-graduation`    | Journey chapter — Celebration           | 1672×941         | G      | `JourneyChapters.tsx` |
| `chapter-05-dreams`        | Journey chapter — Possibility (desktop) | 1915×821         | H      | `JourneyChapters.tsx` |
| `chapter-05-dreams-mobile` | Journey chapter — Possibility (mobile)  | 1122×1402        | H      | `JourneyChapters.tsx` |
| `paper-texture`            | Whole-page grain/paper overlay          | 1254×1254        | M      | global.css (texture)  |
| `style-anchor`             | Design reference anchor                 | 1254×1254        | A      | design only           |

## Rights and consent policy

All generated artwork is **fictional and approved-pending**: no real child is
depicted, no school logo/trademark is reproduced, and no readable event copy,
QR code, or UI is baked into raster art. Rights owner is the producing studio
until the organizer confirms the licensing model; consent reference is "n/a
(fictional scene art)" for every generated asset. **Consented portraits**
(real children) are the only assets requiring documented guardian consent and
school approval before generation or external processing — see
"Intentionally not generated".

## Motion and arrival art

Generated from Section 14 prompts Q–T. Runtime usage is wired where noted;
visual and organizer approval remain pending for the generated artwork.

| Asset prefix                                                                             | Context                                       | Dimensions (W×H)                   | Prompt | Consumed by / status                       |
| ---------------------------------------------------------------------------------------- | --------------------------------------------- | ---------------------------------- | ------ | ------------------------------------------ |
| `motion-foreground-pack`                                                                 | Transparent foreground decoration sheet       | 1254×1254                          | Q      | Phase 7 motion source; runtime crops wired |
| `motion-cloud-cream`, `motion-airplane-blue`, `motion-leaf-lavender`, `motion-star-gold` | Runtime crops from the Q foreground sheet     | 405×279, 385×235, 235×365, 185×220 | Q      | Hero/chapter parallax stickers — wired     |
| `ambient-sparkle-overlay`                                                                | Landscape ambient sparkle overlay             | 1672×941                           | R      | Hero ambient motion — wired                |
| `ambient-sparkle-overlay-mobile`                                                         | Portrait ambient sparkle overlay              | 1122×1402                          | R      | Hero ambient motion — wired                |
| `celebration-confetti`                                                                   | Transparent celebration accents               | 1254×1254                          | S      | RSVP/reveal celebration — wired            |
| `celebration-confetti-mobile`                                                            | Compact mobile celebration accents            | 1254×1254                          | S      | RSVP/reveal celebration — wired            |
| `bandung-arrival-atmosphere`                                                             | Fictional Bandung-inspired arrival atmosphere | 1536×1024                          | T      | Arrival helper — wired; approval pending   |
| `bandung-arrival-atmosphere-mobile`                                                      | Mobile arrival atmosphere                     | 1122×1402                          | T      | Arrival helper — wired; approval pending   |

## Later phases / generated pending consuming feature

| Asset prefix          | Planned context                   | Status                              |
| --------------------- | --------------------------------- | ----------------------------------- |
| `profile-stage`       | Graduate profile stage background | Generated; Phase 5 consumer pending |
| `profile-placeholder` | Graduate profile art placeholder  | Generated; Phase 5 consumer pending |
| `invitation-card`     | Invitation visual                 | Generated; Phase 3 consumer pending |
| `qr-keepsake-frame`   | Keepsake QR frame                 | Generated; Phase 5 consumer pending |
| `sticker-sheet`       | Sticker sheet visual              | Generated; Phase 5 consumer pending |
| `og-event`            | Social share image (1200×630)     | Generated; public metadata consumer |

## Intentionally not generated

| Asset                                          | Reason                                                                                                                                                                    |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dream-vignette-{profile}` (Prompt K)          | Requires an organizer-approved graduate aspiration and symbols; do not invent child-specific content.                                                                     |
| Consented portrait treatment (optional prompt) | Requires documented guardian consent and school approval for sending a real child's photo to an external image provider; local/manual treatment remains the safe default. |

## Conventions

- **Hero** (LCP): AVIF → WebP → PNG, explicit `width`/`height`, `fetchpriority="high"`, `decoding="async"`.
- **Chapters** (below the fold): same sources, `loading="lazy"`, `decoding="async"`, explicit `width`/`height` to prevent CLS.
- **Placeholders**: attractive generated art is used as approved-pending; swap after organizer approval.
- **PNG hardening**: real 192/512 PNG app icons are a Phase 9 item (SVG icons used in the manifest today).
- **Transparent layers**: PNG masters are RGBA with transparent corners; WebP and AVIF derivatives preserve alpha.
- **Local atmosphere**: Bandung artwork is a fictional arrival mood layer, not a depiction of the real school, venue, address, or landmark.
