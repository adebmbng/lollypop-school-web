# Landing Page Revamp Design

**Status:** Approved by the user on 2026-08-13

## Goal

Make the public `/` route feel like a premium illustrated storybook that unfolds as a family's journey to graduation, with richer motion and art direction while preserving the existing event content, route structure, accessibility baseline, privacy boundaries, and mobile performance.

## Direction

Use a cinematic storybook editorial treatment. The existing generated Journey to Tomorrow artwork remains the source of decorative atmosphere. HTML, CSS, and inline SVG remain the source of truth for readable copy, navigation, paths, markers, icons, and calls to action.

The page should feel layered and celebratory without becoming a candy-land theme or a scroll-controlled animation. Motion explains chapter progression, adds depth, and rewards attention; it never hides information or requires motion to complete RSVP.

## Page composition

1. **Hero:** Keep the event identity, headline, logistics, RSVP, and schedule actions. Deepen the scene with a warm atmospheric treatment, floating decorative stickers, sparkle drift, a drawn journey path, a compact event seal, and staggered content entrance. Use the existing desktop/mobile hero art and motion assets.
2. **Journey index:** Add an accessible five-step anchor navigation between the hero and chapter content. Each step has a numbered marker, short chapter label, and a decorative route line. It is horizontal on wider screens and scrollable on narrow screens without trapping touch scrolling.
3. **Journey chapters:** Treat each chapter as a large editorial panel with a chapter number, tonal color, art halo, layered art, and copy. The existing `Reveal` and scene-parallax primitives provide progressive enhancement. The full chapter copy and alt text remain visible when motion is unavailable.
4. **Event details:** Retain the existing event, schedule, and venue sections but give them stronger section rhythm, color fields, card depth, and an arrival-focused visual handoff into logistics.
5. **Final RSVP moment:** Turn the existing RSVP prompt into a calm closing invitation with a path-to-tomorrow visual cue and clear action hierarchy. It must still route to `/rsvp` and remain usable with keyboard, reduced motion, blocked images, and long text.

## Motion rules

- Use opacity, transform, and compositor-friendly background movement only.
- Use existing `useEnhancedMotion`, `useSceneParallax`, `Reveal`, and `usePauseOnHidden` patterns rather than adding a motion dependency.
- Animate the hero path once, gently drift decorative layers, and reveal chapters on entry.
- Do not hijack scroll, autoplay audio, or rely on camera/WebGL.
- Disable decorative animation for `prefers-reduced-motion`, Save-Data, low-memory, and low-core environments while keeping static content complete.
- Keep focus states visible and never move focused controls unexpectedly.

## Asset plan

Reuse the checked-in generated assets for hero, chapter art, stickers, ambient sparkles, paper texture, confetti, and arrival atmosphere. Add `docs/asset-prompts.md` with reproducible prompts for every runtime visual asset plus processing constraints. The prompts explicitly prohibit text, logos, QR codes, identifiable children, and critical UI. No child photograph or biometric input is part of this revamp.

## Testing and verification

- Add a component test for the five-step journey index: all five anchors, labels, and accessible navigation name must render.
- Extend hero/chapter tests for the new semantic markers and final RSVP copy.
- Run the targeted Vitest files after each change, then `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, and `npm run test:e2e`.
- Visually inspect the route at desktop width, 320px mobile width, reduced motion, and image-blocked conditions.

## Out of scope

No new routes, backend changes, invitation or profile privacy changes, identity recognition, real production data, new runtime dependencies, or generated child photography.
