# ThreeUI-Inspired Journey Experience Design

**Date:** 2026-08-22  
**Status:** Approved for autonomous implementation by the user request  
**Reference:** [MengTo/threeui](https://github.com/MengTo/threeui)

## Goal

Make the existing Lollypop Preschool Bandung graduation experience easier to browse, understand, and act on by bringing a compact ThreeUI-inspired application shell to the warm storybook visual system.

The result should feel like a premium event workspace rather than a long marketing page: families can orient themselves quickly, browse the journey chapters, jump to practical logistics, and reach RSVP or graduate access without hunting through the page.

## Context and reference translation

ThreeUI contributes interaction ideas, not a visual or code transplant. The useful patterns are:

- a persistent compact top bar with a strong brand anchor;
- grouped navigation that can be browsed before a destination is chosen;
- a command/search surface for fast route discovery;
- a focused content pane with explicit active state and preview metadata;
- small utility labels, indexed items, and deliberate responsive collapse.

The event remains a light, tactile, illustrated storybook. It will not become a shader catalog, dark developer tool, or WebGL scene. No ThreeUI code, images, fonts, or runtime dependency will be copied into this repository.

## Scope

### In scope

1. Replace the single-purpose header navigation with a compact journey top bar and an accessible navigation drawer/command surface.
2. Add a typed navigation model grouped into `Experience`, `Plan your day`, and `Celebrate` so all primary routes have one source of truth.
3. Add keyboard-friendly route search opened by a visible `Explore` control, `/`, or `Ctrl/Cmd+K`.
4. Add a browseable journey atlas on the home route with five chapter cards and practical route cards. Existing anchor links and route URLs remain authoritative.
5. Refine the shared guest page frame into a content workspace with route metadata, stable page progress, and a practical “next step” handoff where the page already has one.
6. Add responsive, reduced-motion, image-blocked, and keyboard states to the new shell and browse surfaces.
7. Keep the initial route lightweight by using existing assets and CSS/SVG decoration only.

### Out of scope

- Changes to Supabase schemas, token exchange, RSVP submission, seat authority, or profile authorization.
- Facial detection, camera capture, or biometric behavior.
- A dark-mode product theme or a persistent user preference that changes event contrast.
- WebGL, Three.js, shader previews, or a new animation runtime.
- New generated images. Existing approved-pending fictional art is sufficient for the atlas; all essential copy remains HTML.
- Organizer/admin workflows.

## Experience design

### 1. Journey top bar

Desktop uses a sticky top bar with:

- a compass brand mark and short school/theme wordmark;
- a center cluster of grouped primary links (`Experience`, `Plan`, `Celebrate`), with the active route visibly selected;
- a visible `Explore` button with a keyboard hint;
- a high-contrast `RSVP` action.

The bar remains compact and does not cover content. The event identity is always available through the brand link. Mobile collapses the grouped links into a modal-like navigation panel; the `Explore` and `RSVP` actions stay obvious.

The existing skip link, route-focus behavior, safe-area handling, and noindex behavior remain unchanged.

### 2. Explore command surface

`Explore` opens a modal dialog built on the existing `Dialog` primitive. It contains:

- a labelled search input;
- grouped results from the typed navigation model;
- chapter results that navigate to `/#chapter-*` anchors;
- practical route results that navigate to `/schedule`, `/venue`, `/rsvp`, `/scan`, `/privacy`, `/accessibility`, or `/offline`;
- an empty state with a clear reset action.

The dialog supports `Ctrl/Cmd+K`, `/` when focus is not already in a text field, Escape, arrow-key selection, Enter activation, focus return, and a visible close button. Search is local only; it never includes names, tokens, RSVP data, or profile content.

### 3. Journey atlas

The home route gains an indexed browse surface between the hero and the long-form chapter sequence:

- five story cards use the existing chapter art, numbered markers, short descriptions, and stable anchor links;
- practical cards expose `Schedule`, `Venue`, and `RSVP` with one-sentence outcomes;
- cards have a consistent preview frame, route code, and action label;
- the first card is emphasized but no card hides the essential event logistics already present in the hero.

The atlas is a discovery aid, not a replacement for the chapter content. It collapses to a single-column list at narrow widths and remains fully useful with images blocked.

### 4. Guest route workspace

`GuestPageFrame` gains optional route metadata and next-step content without changing its required API. Public and token-gated pages keep their current headings and data states but receive:

- a small route code/label above the heading;
- a consistent progress/utility row where the route already has a journey progression;
- a visually distinct content pane with a strong readable measure;
- an optional next-step handoff that is a normal link/button, not a hidden hover affordance.

Token-gated pages keep private/recovery copy in the existing state boundaries. No raw token or personal data appears in navigation labels, search results, or analytics.

## Component and data boundaries

Create these focused units:

- `src/content/navigation.ts`: typed public navigation groups and browse card metadata. It imports chapter keys/fixtures but does not contain component markup.
- `src/components/layout/JourneyHeader.tsx`: top bar, grouped links, mobile disclosure, and Explore trigger.
- `src/components/layout/JourneyCommandDialog.tsx`: local search, keyboard selection, and focus behavior.
- `src/components/layout/JourneyHeader.module.css` and `JourneyCommandDialog.module.css`: shell-only styles.
- `src/features/event/sections/JourneyAtlas.tsx` and `.module.css`: home browse surface.
- `src/components/story/GuestPageFrame.tsx` and `.module.css`: optional route metadata/workspace framing.

The router remains the source of truth for navigation. The navigation model supplies labels and destinations only; it must not duplicate route resolution or authentication. `Dialog` remains responsible for focus trapping and Escape/backdrop behavior.

## Visual direction

- Keep Story Cream and Ink Night as the high-contrast foundation.
- Use coral for active/primary intent, gold for progress and selected markers, mint/sky/violet as chapter or route accents.
- Borrow ThreeUI's indexed, border-led information rhythm: thin rules, compact metadata, grouped sections, and clear active states.
- Use existing generated art as calm previews with fixed dimensions and lazy loading below the fold.
- Use CSS/SVG for markers, route lines, search icons, and focus treatment.
- Avoid turning every card into a gradient, adding continuous motion, or making the navigation look like an admin dashboard.

## Accessibility and resilience

- Use semantic `header`, `nav`, `main`, `section`, `ol`, and `button` elements.
- Keep all touch targets at least 44 CSS pixels and preserve visible focus.
- The command dialog has a labelled input, live result count, keyboard selection, and a no-results state.
- Mobile navigation is removed from the accessibility tree while closed and returns focus to its trigger when dismissed.
- Reduced motion removes atlas entrance effects, route-line drawing, hover lifts, and drawer transitions while preserving content order.
- Images are decorative or have context-specific alt text; blocked images leave cards and actions intact.
- Search and navigation never read or reveal tokenized invitation/profile data.

## Performance

- No new runtime dependency.
- Home atlas images are lazy except any existing LCP hero art.
- Search filters a small typed in-memory list and does not load profile or camera modules.
- CSS uses transform/opacity only for optional motion and respects the existing capability gate.
- Keep initial public route JavaScript and CSS within the master brief's existing budgets; verify compressed bundle output after the change.

## Testing and evidence

- Unit/component tests cover navigation data, filtered command results, empty search, keyboard activation, focus return, closed mobile menu, atlas card destinations, and route-frame metadata.
- Existing public route tests and invitation/profile state tests remain green.
- Playwright covers desktop/mobile shell rendering, command dialog keyboard flow, atlas links, reduced motion, image blocking, and axe checks.
- Final review includes `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, and `npm run test:e2e`.

## Decision record

This redesign is a frontend presentation layer over the existing event and guest-flow contracts. The reference repository is used for shell/navigation interaction patterns only. Keeping the current light palette, existing art, and route/data boundaries protects the child privacy model, the initial-route performance budget, and the brief's storybook identity.
