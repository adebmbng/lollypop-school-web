# Motion inventory

Every animation in the product, its trigger, duration, easing, reduced-motion
fallback, off-screen/hidden-tab behavior, cleanup, and test evidence. The
principles are documented in development-task.md Section 13.

Tokens: `--duration-fast 160ms`, `--duration-base 260ms`, `--duration-slow
560ms`, `--duration-hero 1000ms`; `--ease-out` (decelerate), `--ease-in-out`,
`--ease-spring`. Under `prefers-reduced-motion: reduce`, `global.css` sets all
duration tokens to 1ms and forces `animation-duration/transition-duration`
to ~0, so every entry below degrades to a static, readable fallback.

| Moment                         | Location                         | Trigger                           | Duration                      | Easing          | Properties               | Off-screen / hidden tab                                                  | Fallback                                                 | Test evidence                          |
| ------------------------------ | -------------------------------- | --------------------------------- | ----------------------------- | --------------- | ------------------------ | ------------------------------------------------------------------------ | -------------------------------------------------------- | -------------------------------------- |
| Hero journey-path draw         | `Hero.module.css`                | On mount                          | `--duration-hero` (1000ms)    | `--ease-out`    | stroke-dashoffset        | n/a (above fold)                                                         | Instant (reduced motion)                                 | reduced-motion e2e (`resilience.spec`) |
| Reveal (scroll fade-up)        | `components/primitives/Reveal`   | IntersectionObserver, 12% visible | `--duration-slow`             | `--ease-out`    | opacity, transform       | observer disconnects after fire                                          | Content visible without JS; instant under reduced motion | JourneyChapters tests + resilience e2e |
| Chapter art parallax drift     | `useParallax`                    | scroll (rAF-throttled)            | continuous                    | linear          | transform (`--parallax`) | disabled under reduced motion                                            | None (disabled)                                          | unit: none (visual)                    |
| Ambient sparkles twinkle       | `AmbientSparkles`                | On mount                          | `--duration-slower` loop      | `--ease-in-out` | opacity, scale           | `usePauseOnHidden` sets `[data-paused]` → `animation-play-state: paused` | `display:none` under reduced motion                      | e2e no-long-animations (resilience)    |
| Envelope card rise             | `InvitationPage.module.css`      | Card mounts on open               | `--duration-slower`           | `--ease-out`    | opacity, transform       | n/a                                                                      | `animation:none` reduced motion                          | invitation e2e                         |
| RSVP success pop               | `ConfirmationPage.module.css`    | Heading mounts                    | `--duration-slower`           | `--ease-out`    | opacity, scale           | n/a                                                                      | `animation:none` reduced motion                          | invitation e2e                         |
| Graduate profile staged reveal | `GraduateProfilePage.module.css` | Sections mount                    | `--duration-slower` + stagger | `--ease-out`    | opacity, transform       | n/a                                                                      | `animation:none` reduced motion                          | profile e2e                            |
| Live "Now" pulse               | `LiveRundown.module.css`         | On current item                   | 1.6s loop                     | `--ease-in-out` | opacity                  | n/a                                                                      | Reduced motion via token override                        | schedule e2e                           |
| Button hover lift              | `Button.module.css`              | hover/focus                       | `--duration-fast`             | `--ease-out`    | transform, shadow        | n/a                                                                      | n/a                                                      | unit Button tests                      |
| Skeleton shimmer               | `Skeleton.module.css`            | On mount                          | 1.4s loop                     | `--ease-in-out` | background-position      | n/a                                                                      | Reduced motion via token override                        | unit Skeleton                          |

## Cross-cutting guarantees

- **No scroll hijacking**: reveals and parallax never control scroll; content
  never depends on scroll position (visible in the DOM from the start).
- **Compositor-friendly**: only opacity, transform, background-position, and
  SVG stroke are animated.
- **Pause off-screen / hidden tab**: `usePauseOnHidden` sets `data-paused` on
  the hero so sparkles pause when the tab is hidden; `Reveal` disconnects its
  observer after firing.
- **Cleanup**: every `requestAnimationFrame`, interval, and observer used by
  motion is cancelled/cleaned on unmount (parallax rAF, live-rundown interval,
  Reveal observer, scanner rAF/stream tracks).
- **Reduced motion**: verified by `e2e/resilience.spec.ts` ("respects
  reduced-motion: no long-running animations") — asserts no computed
  `animation-duration` exceeds 0.1s under `prefers-reduced-motion`.
