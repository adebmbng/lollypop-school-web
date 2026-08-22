# ThreeUI Runtime Journey Design

**Status:** user-authorized implementation design

**Date:** 2026-08-22

## Intent

Implement a complete ThreeUI-inspired interaction model for the Lollypop
Preschool Bandung event experience while adding a real, bounded Three.js
renderer. The event remains the product; ThreeUI supplies the browse shell,
search, filtering, themes, live preview, variant controls, and source-style
documentation patterns.

The user explicitly superseded the earlier “no Three.js/WebGL” presentation
decision. This design records the exception and keeps the original product
quality bar: every 3D moment is decorative, lazy, pausable, accessible through
HTML, and replaceable by the existing storybook art.

## User experience

### Home route

The existing hero remains the first content and continues to contain the event
identity, logistics, and RSVP actions. A lazy-loaded Three.js scene is layered
behind the hero copy and over the existing art as a progressive enhancement.
The scene renders a deterministic constellation path, chapter nodes, a soft
portal ring, and small drifting particles. It never owns text, navigation, or
event facts.

The static hero art remains visible until the renderer is ready and remains the
complete fallback when WebGL 2 is unavailable, the device is low power or in
data-saver mode, the user prefers reduced motion, the tab is hidden, or the
canvas encounters a runtime error.

### `/studio` route

The Studio route is the complete ThreeUI-style reference surface for the event:

- Desktop has a compact top bar and a persistent left navigation rail.
- The rail groups Browse, Story, Plan, and Guest tools, shows the current
  destination, and opens a search dialog with `Ctrl/⌘K` and `/` shortcuts.
- Browse presents a responsive grid of typed Journey Studio items. Each card
  has an index, category, short description, static art thumbnail, and a
  visible action. Search and category filters preserve source order and have a
  useful empty state.
- Selecting an item opens a documentation-style detail surface with a live
  preview, variant tabs, three bounded controls (motion, constellation
  density, and orbit scale), and tabs for Experience, Renderer notes, and
  Accessibility. The controls update the live preview without changing the
  underlying event data.
- The theme control switches between three local Studio palettes (Night,
  Paper, and Moss). The selection is persisted under a namespaced local-storage
  key and never changes token-gated or organizer data.
- Mobile collapses the rail behind a labeled menu button. The detail panel
  becomes normal flow content; no horizontal scroll or hover-only action is
  required.

The Studio is linked from the public header and is also discoverable from the
existing Explore command surface. It does not replace the event routes.

## Architecture

### Runtime boundaries

`src/features/journey-studio/` owns the new product-facing feature. It is split
into typed catalog data, the browse shell, detail controls, and the live scene.

`src/lib/three/` owns the renderer boundary. The React component only manages
the host element, capability state, lifecycle, and options. The renderer
factory owns Three.js objects, resize handling, animation, and disposal. No
private invitation/profile values cross into the renderer.

The renderer uses `three` from npm and the current WebGL 2-capable
`WebGLRenderer`. It is loaded through a route/feature lazy boundary. Creation
is deferred until the host intersects the viewport and the browser is idle when
that API exists. The first route still ships useful HTML and existing art while
the Studio/scene chunk loads.

### Renderer contract

```ts
type JourneySceneVariant =
  | 'wonder'
  | 'courage'
  | 'curiosity'
  | 'celebration'
  | 'possibility';

type JourneySceneOptions = {
  variant: JourneySceneVariant;
  speed: number;
  density: number;
  orbitScale: number;
  interactive: boolean;
};

type JourneySceneRenderer = {
  resize(width: number, height: number): void;
  render(now: number): void;
  dispose(): void;
};
```

The factory must handle renderer construction failure by returning a typed
error path to the host. All GPU resources, observers, animation frames, and
event listeners are released on unmount. Rendering stops while the document is
hidden or the host is outside the viewport. Reduced motion renders one static
frame and does not request an animation loop.

### Data model

Studio catalog items are typed records with stable IDs, categories, labels,
descriptions, keywords, a source journey variant, thumbnail path, and a list of
supported controls. Catalog items derive chapter copy from the existing typed
fictional fixtures; they do not duplicate event or graduate data.

## Accessibility and resilience

- Canvas elements are decorative (`aria-hidden="true"`) and never contain
  meaningful text.
- Every live preview has an adjacent visible label and static descriptive copy.
- All controls are native buttons, inputs, or links with 44px touch targets,
  visible focus, keyboard activation, and `aria-pressed`/`aria-selected`
  state where applicable.
- Search uses a labeled input, grouped results, a live result count, Escape
  close, and an empty state with a clear action.
- Reduced motion disables continuous rendering, pointer tilt, and transition
  choreography. The static art and HTML remain fully visible.
- Blocked images leave the HTML card and renderer fallback readable. WebGL
  failure leaves the underlying static story scene in place.
- No camera, microphone, child photo, invitation token, graduate token, or
  private repository response is passed to Three.js.

## Verification

Unit/component coverage will prove:

- typed catalog order and search/category filtering;
- renderer option normalization and variant mapping;
- reduced-motion and low-power gating;
- renderer disposal and no animation loop in reduced-motion mode through the
  host contract;
- Studio keyboard navigation, theme persistence, empty state, variant/control
  selection, and mobile disclosure behavior.

Playwright coverage will prove:

- `/` exposes the hero fallback and, when WebGL is available, a canvas marked
  as the live scene without hiding event content;
- `/studio` supports browse/filter/search, detail selection, variant changes,
  controls, theme switching, Escape/menu focus, blocked images, reduced motion,
  and axe critical/serious violation checks;
- the public event routes and token-free navigation remain intact.

## Acceptance criteria

1. The home route contains a real Three.js canvas in a capable, enhanced-motion
   browser and keeps the current static hero content usable in every fallback.
2. `/studio` exposes the full reference interaction model: rail, browse grid,
   search, category filters, theme palettes, live preview, variants, controls,
   source-style tabs, and responsive mobile navigation.
3. The implementation has no duplicated chapter story section and no private
   data or child imagery sent to the renderer.
4. `prefers-reduced-motion`, data-saver, low-power, hidden-tab, resize, WebGL
   failure, and unmount paths are covered by code and tests.
5. The full repository quality gate passes, the new dependency is audited, and
   the feature is committed and pushed on a new branch.

