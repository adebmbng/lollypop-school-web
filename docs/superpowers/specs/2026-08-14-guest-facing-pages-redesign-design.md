# Guest-Facing Pages Redesign Design

**Status:** Design direction approved by the user on 2026-08-14; written specification ready for review. Implementation has not started.

## Goal

Extend the premium “Journey to Tomorrow” storybook treatment from the public landing page to every guest-facing route. The site should feel like one coherent keepsake journey: welcoming for families, joyful for children, useful on a phone, and trustworthy around invitations, graduate profiles, privacy, and camera access.

The redesign is a visual and interaction layer over the existing typed event, invitation, RSVP, seating, profile, and scanner flows. Existing privacy boundaries, route contracts, server-backed reservation behavior, and event content remain authoritative.

## Scope

The redesign covers these guest-facing routes:

- Public information: `/schedule`, `/venue`, `/privacy`, `/accessibility`, and `/offline`.
- Family invitation journey: `/rsvp`, `/i/:invitationToken`, `/i/:invitationToken/rsvp`, `/i/:invitationToken/seats`, and `/i/:invitationToken/confirmation`.
- Consent-aware graduate journey: `/g/:profileToken` and `/scan`.

The root `/` landing page is the visual reference and already contains the first implementation of the storybook language: the compass header, journey index, illustrated chapters, layered art, path motifs, and arrival-focused event details.

The organizer `/admin` shell and development-only `/playground` are out of scope. They should not be forced into the guest visual system or changed as part of this work.

## Non-goals and boundaries

- No new routes, backend endpoints, database schema, authorization model, or production content.
- No real child names, birthdays, photos, aspirations, invitation tokens, household details, or attendance data.
- No child identification, face matching, biometric embeddings, camera uploads, or persisted camera frames.
- No automatic camera start on `/scan`; camera access begins only after an explicit user action.
- No new runtime animation, camera, QR, map, or icon dependency when CSS, inline SVG, and existing utilities can provide the behavior.
- No scroll hijacking, autoplay audio, WebGL requirement, or motion that hides required information.
- No generated child photography or identity-bearing artwork. Existing generated backgrounds and privacy-safe placeholders remain the approved asset boundary.

## Audience and product priorities

The primary guests are parents, children, and family members using a phone to understand the event, respond to an invitation, choose seats, or revisit a graduate keepsake. The experience should feel special enough to share but clear enough to use while arriving at a venue.

Priority order:

1. Trust and clarity around private invitation/profile data, RSVP status, seat state, and camera behavior.
2. Fast, legible, touch-friendly completion of the family journey on a narrow phone screen.
3. A memorable storybook atmosphere with purposeful motion and art direction.
4. Delightful details that reward exploration without blocking content, navigation, or recovery.

## Design principles

### One continuous journey

All guest routes share a recognizable compass header, route-aware active state, typography, paper texture, path motifs, rounded editorial cards, and a family of warm color themes. Each page has its own emotional chapter rather than looking like an unrelated utility screen.

### Keepsake objects, not generic dashboards

Important content is presented as tangible storybook objects: invitation paper, timeline cards, trust seals, path markers, seat cards, profile stages, and confirmation keepsakes. These objects may use layered borders, paper shadows, small illustrated details, and tactile hover/focus states, but readable HTML remains above all decorative art.

### Useful first, cinematic second

The event date, address, RSVP controls, step state, seat availability, profile privacy state, and recovery actions must remain obvious before decorative effects are considered. A page must still be complete with images blocked, reduced motion enabled, a slow connection, or a missing optional capability.

### Full motion by default, respectful fallback

Modern phones and capable browsers should receive the intended premium motion by default: layered entrances, path travel, gentle floating details, staged reveals, and selection feedback. `prefers-reduced-motion: reduce` is the explicit user-controlled override and must replace movement with instant or opacity-only equivalents. Save-Data, low-memory, low-core, or other capability checks may disable only optional decoration when the device cannot safely sustain it; they must not create a general “calm mode” for ordinary users.

### Private by construction

Tokenized routes reveal only the data authorized by the existing resolver/repository layer. Invalid, expired, revoked, declined, offline, loading, and conflict states are designed as first-class story states. Decorative language must never imply that a response or seat reservation succeeded before the authoritative operation confirms it.

## Shared guest shell

The existing header and route contracts remain the foundation. Add a reusable shell layer so new page treatments feel related without flattening every route into the same layout.

### `GuestPageFrame`

`GuestPageFrame` owns the semantic page landmark, route theme, paper/atmosphere layers, optional chapter path motif, content width, and consistent spacing. It accepts page-specific eyebrow, title, lead copy, and optional actions while keeping the header, main landmark, focus behavior, and footer relationship predictable.

The frame must support a compact mobile composition first, then expand into editorial two-column or layered compositions at larger widths. Decorative layers are `aria-hidden`, use `alt=""` where applicable, and never sit between a control and its accessible name.

### `StoryIntro`

`StoryIntro` renders the shared eyebrow, title, emotional line, and practical explanation. The practical copy is always in the DOM; it is not revealed only after animation. Long event names, translated text, and user-provided invitation names must wrap without clipping.

### `JourneyProgress`

`JourneyProgress` is a semantic navigation/progress primitive for routes with ordered stages. It supports the landing-page journey index, the RSVP steps, and the invitation-to-confirmation family flow without pretending that unrelated public pages are incomplete. It exposes current, completed, and upcoming states to assistive technology and preserves native horizontal scrolling on narrow screens when the step list exceeds the viewport.

### `KeepsakeCard`

`KeepsakeCard` provides the paper object treatment for invitations, timeline milestones, seat selections, profile story chapters, QR sharing, and confirmation summaries. It supports variants for cream, coral, mint, violet, and ink surfaces, but content remains ordinary semantic HTML with visible focus and sufficient contrast.

### `TrustPanel`

`TrustPanel` presents privacy, token, camera, consent, or reservation explanations beside the action they qualify. It should use short headings, plain language, and an optional inline link to the full privacy/accessibility page. Trust content must not be hidden inside an unlabeled decorative interaction.

### `ActionGroup`

`ActionGroup` keeps primary and secondary actions visually consistent and touch-safe. It supports a primary action, contextual secondary action, and recovery/back action without changing the existing routes or business behavior. Buttons, links, and disabled states retain their native semantics.

### `StoryState`

`StoryState` gives loading, empty, invalid, expired, revoked, offline, conflict, and error states the same visual grammar as the successful journey. It accepts a clear explanation and an appropriate recovery action. It must not show private or stale content while a token is unresolved, and must not present a success illustration for an unconfirmed write.

### Shared visual language

- Event/schedule/venue pages use sunrise gold, warm cream, ink navy, meadow mint, and open-sky blue.
- Invitation and RSVP pages use coral, cream, paper gold, and soft rose accents.
- Seating uses meadow mint, open sky, coral selection, and ink availability states.
- Graduate profiles use dream violet, gold, cream, and quiet coral accents.
- Privacy and accessibility use ink, mint, cream, and calm blue for trust and clarity.
- Offline and generic error states use lavender, cream, and ink with restrained celebratory detail.

Each route gets a small path or constellation cue that indicates where it sits in the journey. The cue is decorative and cannot be the only representation of progress or status.

## Public page designs

### `/schedule` — “The day unfolds”

Open with an editorial `StoryIntro` that frames the schedule as a sequence of moments rather than a plain list. The practical date, timezone, venue, and schedule details remain prominent near the top.

Render the schedule as a semantic ordered list of timeline milestones. Each milestone includes its time, label, description, and an optional location or arrival note. Use a CSS/SVG path and numbered markers to connect milestones; the path is decorative and does not replace the list semantics.

On event day, an optional “now” or “next” treatment may highlight the relevant milestone using existing event-time state. When the state is unavailable or the event is not in progress, show the complete schedule without a misleading live indicator. End with an RSVP action and a venue/directions action.

Loading, empty, and unavailable schedule states use `StoryState` and explain what is missing without inventing a timetable.

### `/venue` — “Find your way here”

Use the existing Bandung arrival atmosphere as a wide, low-contrast welcome layer. The address, event date, and primary directions action must be readable before the artwork is considered. The map is supporting context, not the sole source of directions.

Organize practical information into keepsake cards for walking/transit guidance, driving/parking, arrival timing, accessibility assistance, and contact/update instructions. Preserve external map links and the existing venue data source. Include a text address and a copyable or selectable representation so guests can arrive without images, JavaScript map rendering, or camera access.

The mobile layout places address and directions first, then practical cards, then atmosphere. The desktop layout may pair the arrival art with the address card while keeping the action in the first viewport.

### `/privacy` — “Your privacy, plainly”

Make this a trust-first page with a calm ink/cream composition and short, scannable sections. Explain:

- what an invitation token or graduate profile token grants;
- why QR links use revocable high-entropy tokens rather than names or personal data;
- what the optional scanner/camera can and cannot do;
- that camera frames are processed locally for code scanning, are not used for identity, and are not uploaded or persisted;
- what profile, RSVP, and seating data the experience needs;
- what is never collected or inferred;
- how to contact the school or organizer with a privacy question.

Use visible headings and normal document flow by default. Accordions are optional only when they improve long-page scanning and must expose their state and content to keyboard and assistive technology. Link to the accessibility page and keep the token/privacy explanation beside token-based actions elsewhere.

### `/accessibility` — “Welcoming everyone”

Present practical guidance and commitments as cards for keyboard access and focus, color/contrast, motion, readable type and zoom, camera-free alternatives, and venue assistance. Explain that the site remains usable without camera permission, images, or animation. Include a clear contact path for accommodation requests.

The page itself must demonstrate the commitments: visible focus, semantic headings, sufficient contrast, no hover-only meaning, logical mobile order, and no essential information hidden behind motion.

### `/offline` — cached essentials

Keep the offline screen lightweight and useful. Show the event identity, a short explanation that the requested content is unavailable, and the locally cached essentials when present: event date, venue text, key contact, and a route back to the landing page or previously cached page.

Do not load remote imagery as a requirement for the offline state. Use CSS paper texture and inline SVG motifs only. Clearly distinguish cached information from actions that require a connection, including RSVP writes, seat holds, and token resolution.

## Family invitation journey

The family flow gets the richest keepsake treatment because it is the primary guest task. The visual language should make progress and next actions obvious without turning forms into a game or hiding validation.

### `/rsvp` — private journey key entry

Present the invitation-code form as a coral-and-cream paper keepsake. The code field is the dominant input, with a clear explanation of where the code came from and why it keeps the invitation private. Keep the existing token-shape validation, error wording intent, venue/contact recovery path, and route behavior.

Use a short progress cue that says the guest is beginning the private journey, not that RSVP is already complete. The form remains easy to use with paste, keyboard, large touch targets, browser autofill, and screen readers. Do not expose token values in decorative URLs, page titles, analytics labels, or generated art.

### `/i/:invitationToken` — invitation reveal

Retain the envelope interaction, open/skip controls, focus handoff, invitation greeting, event details, RSVP deadline, update-response route, privacy note, and recovery states. Reframe the envelope and card as a richer paper keepsake with a drawn path, seal, soft layered shadows, and a staged reveal.

The open animation is progressive enhancement. “Open invitation” and “Skip animation” remain explicit, keyboard reachable, and visible. The card's greeting, date, time, venue, household context, and RSVP action remain available if the envelope asset fails or motion is reduced.

### `/i/:invitationToken/rsvp` — four-step response

Keep the existing four-step order and data behavior:

1. Attending — accept or decline with clear consequences.
2. Guests — choose the permitted guest count.
3. Details — provide the required attendee information.
4. Review — inspect the complete response before submission.

Use `JourneyProgress` with a coral active marker, gold completed markers, and ink/cream upcoming markers. The active step becomes a focused keepsake card; completed steps can be reviewed without losing input. Preserve autosaved drafts, validation, idempotent submission, server authority, error recovery, and the existing decline path.

On mobile, steps remain a normal vertical document flow with a compact progress header; they must not become a horizontally trapped carousel. Validation errors are placed near fields and summarized in an accessible way. Motion may stage fields entering the card but may not delay focus, validation, or submit feedback.

### `/i/:invitationToken/seats` — illustrated seating

Present the auditorium as an illustrated map with accessible seat controls and an equivalent list/table-like view. Keep the existing seat availability semantics, legend, recommendations, organizer-assisted selection, reservation hold countdown, conflict handling, expiry, and server confirmation behavior.

Use mint/sky for available and neutral seats, coral for the current selection, gold for recommended or held-by-this-family state, and ink/soft gray for unavailable seats. Color is never the only status cue; use text, shape, labels, and accessible names as well.

The map may animate a selected path or spotlight, but selection feedback must be immediate and conflicts/expiry must be direct and unambiguous. On small screens, the list view is equally prominent and should be the practical fallback for zoom, keyboard, touch, and assistive technology users.

### `/i/:invitationToken/confirmation` — path to a star

Use the confirmation path and star as a celebratory visual for an authoritative successful response. Include a keepsake summary of the response, event details, and next actions for seats, calendar export, Google Calendar, and directions. Keep update-response and return actions visible.

The declined state remains dignified and useful: confirm the recorded response without implying attendance or reserved seats, and retain the appropriate update/contact action. Loading, failed submission, offline, or unconfirmed states use `StoryState` and must not show the success celebration.

Confetti remains restrained, transparent, lazy where possible, and disabled only for explicit reduced motion or capability fallback. The confirmation content must remain stable when images are blocked.

### Family-flow state rules

Every token-backed page must visibly distinguish these cases where applicable: resolving, loaded, invalid, expired, revoked, offline, server error, conflict, and successful confirmation. The route's theme can change the paper color and motif, but state language stays plain and consistent. Never flash private invitation or profile content before authorization resolves.

## Graduate and scanner journey

### `/g/:profileToken` — private graduate keepsake

Treat a loaded profile as a consent-aware keepsake portal, not a public directory. The hero should pair the resolved display name, optional pronunciation, consented portrait or privacy-safe placeholder, and dream statement with a calm profile-stage background. Use staged story chapters for the existing memory, favorite, dream, and timeline content.

The page may add soft path strands, halo movement, and a dream-horizon vignette, but the meaningful profile fields remain readable HTML. Never infer a child identity from a face, URL slug, camera image, or visual similarity. The invalid/revoked/consent-pending states show no partial private data and use a recovery link to privacy or the school contact path.

Include the existing QR share card as a separate keepsake panel. The QR itself is rendered in HTML/SVG or the existing QR utility with a quiet high-contrast center; the generated `qr-keepsake-frame` is decorative only. Explain that the code contains a revocable token, not the child's name or profile data. Keep copy/share actions usable without relying on the QR image.

### `/scan` — intentional, privacy-safe scanner

Change the current automatic camera-start interaction to an explicit “Use camera” action. Manual code entry is equally prominent from the first render and remains the complete fallback.

After the user opts in, show a large camera frame with a clear target, live status, privacy note, retry/stop controls, and manual-entry action. Preserve the native `BarcodeDetector` path and lazy `jsQR` fallback, stream cleanup, invalid-code handling, and route behavior. Camera permission, unsupported browser, old device, low-light, denied permission, stopped stream, and malformed code states each need plain recovery guidance.

The scanner may perform local QR detection only. It must not identify a child, compare biometric embeddings, upload camera frames, or persist a photo. Stop all tracks when leaving, stopping, or failing. The camera preview is never required for the profile route; a valid token remains the authorization boundary.

Full motion is used for the opt-in scanner frame on capable devices, with a static frame and immediate state transitions for explicit reduced motion or capability fallback. Camera access must never begin from hover, route load, or a decorative animation.

## Asset and prompt strategy

The existing `docs/asset-prompts.md` is the source of truth for generated art direction and processing constraints. It already covers every bitmap family required by this redesign:

- landing atmosphere and chapter art;
- invitation background and profile stage;
- privacy-safe profile placeholder;
- QR keepsake frame;
- Bandung arrival atmosphere in landscape and mobile crops;
- paper texture, sparkle overlays, and confirmation confetti;
- mobile-specific compositions where cropping would change the story.

No additional generated bitmap is required for schedule timelines, seat maps, scanner frames, privacy/accessibility icons, or route status states. Build those with CSS and inline SVG so labels, focus rings, seat names, QR contrast, and state changes remain crisp and accessible.

If a later implementation slice identifies a genuinely missing atmospheric asset, add its reproducible prompt to `docs/asset-prompts.md` before using it. Every prompt must preserve the existing prohibitions: no text, logos, QR codes, UI, identifiable people, child photography, or critical information in generated art. Do not upload real child photography without documented guardian consent and school policy approval.

## Data and architecture boundaries

Keep event, schedule, venue, invitation, RSVP, seat, and profile content in the existing typed configuration/repository boundary. Shared components receive typed display data and callbacks; they do not create a second source of truth or reach into storage directly.

Preserve the existing server-authoritative behavior for RSVP writes and seat holds/confirmation. Visual progress can optimistically reflect local navigation, but success visuals must follow the authoritative repository result. Preserve draft persistence and idempotency safeguards.

Keep token parsing and resolution in the existing route/repository layer. Shared shell components may receive a safe state and sanitized display values, but must not log or expose raw invitation/profile tokens. Do not add analytics that include names, tokens, RSVP details, seat choices, camera frames, or profile content.

Use the current `Reveal`, `useEnhancedMotion`, `useSceneParallax`, and `usePauseOnHidden` patterns where they fit. Do not add a motion library. Lazy-load the scanner, QR-heavy work, seat map, and any heavier motion module so the root route and public utility pages remain lightweight.

## Responsive and accessibility behavior

- Build mobile-first and verify at 320px and 390px widths before desktop polish.
- Keep content in normal document flow; avoid fixed-height panels that clip long names, translations, errors, or enlarged text.
- Preserve semantic landmarks, heading hierarchy, ordered lists for schedules/progress, labels, descriptions, fieldset/group relationships, and live regions for asynchronous state.
- Give every interactive seat, scanner action, envelope control, QR action, and timeline link a useful accessible name.
- Keep focus visible and stable through route transitions, envelope reveal, form-step changes, seat conflicts, and scanner permission changes.
- Maintain sufficient contrast in all route themes and never communicate state through color alone.
- Make camera-free, image-free, and motion-free paths complete rather than merely “accessible alternatives.”
- Support keyboard use, touch use, zoom, text wrapping, blocked images, and offline states without requiring a particular viewport or input device.

## Performance and motion behavior

Use compositor-friendly opacity and transform transitions, static CSS/SVG path drawings, and existing pause-on-hidden behavior. Do not animate layout properties continuously. Pause or remove off-screen ambient animation. Keep decorative images lazy except for the first-viewport art needed on the current route.

The default capable-device experience includes gentle layered movement, staggered entrances, path travel, card lift/tilt within safe bounds, selection feedback, and profile/scanner atmosphere. Explicit reduced motion removes path travel, floating, parallax, confetti movement, and staged delays while keeping the same hierarchy, focus, and content. Capability fallback removes optional decoration only when evidence indicates it may harm performance.

## Implementation slices

Implementation should proceed in three coherent vertical slices after this specification is approved:

1. **Public and shared shell:** add the shared primitives and redesign `/schedule`, `/venue`, `/privacy`, `/accessibility`, and `/offline`; preserve the landing-page language and its tests.
2. **Invitation and family flow:** redesign `/rsvp`, invitation reveal, RSVP steps, seats, and confirmation; preserve all repository behaviors and add state/accessibility coverage.
3. **Profile and scanner:** redesign the graduate keepsake and intentional scanner flow; verify privacy-safe states, explicit camera intent, cleanup, manual fallback, and mobile behavior.

Each slice includes its typed display states, responsive layout, loading/error/empty behavior, accessibility checks, tests, and asset references. Do not mark a slice complete from a happy-path visual check alone.

## Verification strategy

Run targeted component tests for each changed page and shared primitive during implementation. The final guest-facing quality gate must include:

- `npm run format:check`
- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run build`
- `npm run test:e2e`

The end-to-end coverage must exercise public navigation, invitation code recovery, envelope open/skip, RSVP step navigation and validation, declined and accepted confirmation, seat selection/hold/conflict/expiry, invalid or revoked profile tokens, manual scanner entry, explicit camera permission flow, and offline/error states where the test harness supports them.

Verify the pages visually and semantically at desktop, 390px, and 320px widths; with reduced motion; with images blocked; with keyboard-only interaction; and with automated accessibility checks. Inspect the production build for route-level asset loading and ensure scanner, seat-map, and QR-heavy code are not pulled into the initial landing-page bundle unnecessarily.

## Acceptance criteria

The redesign is complete when:

- all in-scope guest routes look and feel like chapters of the same Journey to Tomorrow keepsake;
- the shared shell and primitives reduce repeated visual logic without hiding page-specific content or behavior;
- the family invitation journey has clear progress, rich but restrained motion, and complete recovery for invalid, offline, conflict, and error states;
- schedule and venue information remains faster to understand than the decorative layer and works without images or maps;
- privacy and accessibility pages explain the actual boundaries in plain language and the UI demonstrates them;
- profile routes never expose unauthorized data and scanner routes never identify, upload, or persist camera imagery;
- camera access requires explicit intent and manual token entry remains equally usable;
- full motion is the default on capable devices, while explicit reduced motion removes movement without removing meaning;
- keyboard, screen-reader, touch, zoom, 320px layout, blocked-image, offline, and reduced-motion checks pass;
- the complete quality gate passes and the generated-art prompt sheet remains aligned with every asset actually used;
- no production data, secrets, new runtime dependency, or out-of-scope admin redesign is introduced.

## Decision log

| Date       | Decision                                                                                                          | Reason                                                                                                                                                       |
| ---------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2026-08-14 | Guest-facing routes only; `/admin` and `/playground` remain out of scope.                                         | The immediate product priority is the parent/child guest journey, while the organizer shell has different information density and security needs.            |
| 2026-08-14 | Use a continuous journey shell plus tactile keepsake components.                                                  | This extends the approved landing-page language while allowing schedule, forms, seating, privacy, and profile pages to retain their own practical hierarchy. |
| 2026-08-14 | Full motion is the default on capable devices; explicit `prefers-reduced-motion` is the user-controlled override. | The audience expects a rich phone experience. Motion should be removed for users who request it, not broadly reduced for ordinary capable devices.           |
| 2026-08-14 | Use CSS/SVG for timelines, seats, icons, scanner frames, and QR framing.                                          | HTML/SVG keeps interactive labels, focus, contrast, and state changes crisp while avoiding unnecessary bitmap or runtime dependencies.                       |
| 2026-08-14 | Scanner camera access requires an explicit user action.                                                           | Camera permission is privacy-sensitive and must never begin as a side effect of visiting a route.                                                            |
| 2026-08-14 | Reuse the existing asset prompt sheet and add prompts only for genuinely missing art.                             | The current generated families cover the required atmosphere without introducing unnecessary imagery or identity risk.                                       |

## Open risks to verify during implementation

- The richest compositions need visual inspection on real narrow phone widths to catch overlap, clipping, or touch-target compression that automated tests may miss.
- Existing generated art may need crop or contrast adjustments for long localized copy and blocked-image fallback; any regeneration must remain within the prompt-sheet constraints.
- Camera permission and barcode fallback behavior require browser/device coverage beyond the default desktop test environment.
- The final RSVP, seat, privacy, retention, and media-consent policies remain organizer-provided production inputs; fixtures are acceptable during development but do not authorize launch.
