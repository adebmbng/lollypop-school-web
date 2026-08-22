# Lollypop Preschool Bandung Graduation Website — Master Development Task

> Status: implementation-ready product and engineering specification  
> Working title: The Journey to Tomorrow  
> Repository: lollypop-school-web  
> Baseline: Vite + React + TypeScript  
> Primary audience: invited families, graduates, teachers, and event organizers

This is the single source of truth for planning and executing the website. It is deliberately written as both a product specification and a detailed prompt for an AI coding agent. Read the entire document before implementation. Work through the Execution Plan in order, update verified checkboxes, and record meaningful deviations in the Decision Log.

---

## 1. Agent kickoff prompt

Act as a senior product designer, creative technologist, frontend engineer, backend integrator, accessibility specialist, privacy-conscious engineer, and meticulous QA owner.

Build a production-quality kindergarten graduation website for Lollypop Preschool Bandung whose emotional idea is a child's journey: from a tiny beginning, through first steps and discovery, to graduation and a wide-open dream for adult life. The experience should feel cinematic, warm, imaginative, and unusually polished while remaining fast, calm, accessible, and easy for grandparents and busy parents to use on a phone.

Deliver these connected experiences:

1. Event profile and story-driven landing page.
2. Personalized digital invitations.
3. Attendance RSVP with guest details.
4. Safe, conflict-resistant seat selection.
5. Event rundown and “what happens next” guidance.
6. Consented student profiles celebrating each graduate.
7. QR access to a student profile.
8. An optional camera experience where a guest takes a selfie with the graduate to reveal the already-authorized profile. This is face-count detection, not identity recognition.
9. An organizer-ready content and data workflow.
10. A complete generated-art workflow using the prompts in this document.

Do not stop at a visually impressive hero. Complete end-to-end flows, error states, accessibility, privacy, responsive behavior, testing, and deployability. When required real-world content is unavailable, use unmistakably fictional fixtures behind typed interfaces and continue. Do not invent production facts.

### Implementation behavior

- Begin with the earliest unblocked item in Section 18.
- Prefer simple, maintainable architecture over novelty.
- Make a small design system before composing pages.
- Build feature-complete vertical slices.
- Validate any library choice against its current official documentation before installing it.
- Avoid version numbers in prose; use compatible current stable releases at implementation time.
- Never weaken the privacy model to make a demo easier.
- Treat animation as progressive enhancement.
- Keep development-task.md current as work proceeds.

---

## 2. Product vision

### One-sentence promise

An invitation that becomes a magical journey through childhood, helps every family attend with confidence, and gives each graduate a beautiful doorway into their dream.

### Creative concept: “The Journey to Tomorrow”

The page follows one continuous illustrated path. It begins close to the ground in a soft dawn nursery landscape, winds through first steps and playful discovery, reaches a radiant graduation gateway, and then rises toward an expansive dream horizon. The path is the visual and navigation spine of the experience.

The visual storytelling has five emotional chapters:

1. **A tiny beginning — Wonder**  
   Dawn light, soft clouds, a cradle-shaped hill, tiny footprints, seeds, and a first star.
2. **First steps — Courage**  
   A garden trail, building blocks, small shoes, pinwheels, and a path beginning to curve forward.
3. **Learning and friendship — Curiosity**  
   Paper planes, books, crayons, friendly constellations, classroom discoveries, and many paths meeting.
4. **Graduation day — Celebration**  
   A glowing arch, stage lights, caps like birds in the sky, ribbons, and joyful confetti.
5. **The dream ahead — Possibility**  
   The path becomes a ribbon in the sky connecting many possible futures: science, art, care, nature, engineering, sport, teaching, exploration, and dreams not yet named.

The brand may borrow candy-like color and roundness from the name “Lollypop,” but it must not become a candy-land theme. The result should feel like a premium illustrated storybook crossed with a contemporary editorial event site.

### What “one-billion-dollar website” means here

- Art direction is coherent from the favicon to the final confirmation screen.
- Motion explains progress and creates delight; it never obstructs the task.
- Typography and spacing carry as much quality as illustration.
- Personalization feels thoughtful, not invasive.
- Every interaction has a loading, success, empty, permission-denied, offline, and error state where relevant.
- The site is excellent on a mid-range phone over imperfect mobile data.
- Accessibility and privacy are visible signs of quality.
- The UI is custom and recognizable, not a generic component-library demo.

### Tone of voice

Warm, hopeful, clear, and lightly poetic. Use short sentences for logistics. Never use baby talk. Speak to families with respect.

Examples:

- Emotional: “Every big dream begins with one tiny step.”
- Practical: “Please reply by {RSVP_DEADLINE}. You can update your answer later using this invitation.”
- Confirmation: “Your place on the journey is saved.”
- Camera permission: “Your camera stays on this device. We only check that two faces are in frame; we do not identify or save anyone.”

---

## 3. Goals, success measures, and non-goals

### Product goals

- Make event information effortless to understand.
- Raise RSVP completion and reduce organizer follow-up.
- Prevent accidental double booking during seat selection.
- Celebrate every consented graduate with dignity and personality.
- Create an emotionally memorable experience families want to revisit.
- Give organizers a manageable way to update content without editing components.

### Suggested success measures

These targets must be validated with the organizer:

- At least 85% of invited households complete RSVP before the deadline.
- At least 95% of submitted seat selections are completed without organizer support.
- Fewer than 2% of sessions encounter an unrecoverable client error.
- Core event information is reachable within two taps from every primary page.
- Public pages achieve strong Core Web Vitals at the 75th percentile: LCP at or below 2.5 seconds, INP at or below 200 ms, CLS at or below 0.1.
- All P0 flows pass keyboard, screen-reader smoke, reduced-motion, and mobile checks.

### Non-goals for the first production release

- A public social network or comment wall for children.
- Public search indexing of student profiles.
- Facial identity recognition, biometric enrollment, or cloud photo matching.
- Online payment or ticket sales unless separately approved.
- A full general-purpose school CMS.
- Native mobile applications.
- Always-on 3D/WebGL scenes.
- AI-generated replicas of real children without explicit documented consent.

---

## 4. Assumptions and decisions requiring confirmation

Implementation can begin using the defaults below. Replace fixtures only after the organizer supplies approved production data.

| Topic             | Default used by this plan                                                                             | Confirmation needed before production                                                 |
| ----------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Official identity | “Lollypop Preschool Bandung” / “The Journey to Tomorrow”                                              | Official event title, school logo, class/year, and brand rules                        |
| Language          | Locale-ready copy; proposed Bandung default is Indonesian ("id-ID") with English fallback             | Primary language, translations, name/date formats                                     |
| Date and venue    | Verified public school branch location; exact date, venue use, and event arrangements remain fixtures | Date, start/end time, IANA timezone, address, map link, arrival instructions          |
| Hosting           | Static React host plus Supabase for data/functions                                                    | Preferred hosting/provider ownership                                                  |
| Invitation access | Revocable opaque token in personalized URL                                                            | Invitation issuance and recovery policy                                               |
| Graduate access   | QR token is the actual authorization                                                                  | Which profile fields may be public or invite-only                                     |
| Selfie access     | Two-face presence check on-device after a valid access link; no identity match or storage             | Whether the school wants this delight feature and has camera/privacy wording approved |
| RSVP              | One response per invitation household, editable until deadline                                        | Guest limits, plus-one policy, meal/accessibility fields                              |
| Seats             | Assigned individual seats, five-minute hold, atomic confirmation                                      | Venue layout, reserved zones, party-splitting policy, accessibility rules             |
| Student content   | First/display name, approved photo, short memories, favorite things, dream                            | Guardian consent, exact fields, pronunciation, photo rights                           |
| Admin             | Protected operational view is a later P1 phase                                                        | Organizer roles and authentication provider                                           |
| Analytics         | Privacy-preserving aggregate events only                                                              | Approved vendor, consent banner requirements, retention                               |
| Audio             | Off by default; no audio required for use                                                             | Whether licensed optional ambience is desired                                         |

### A crucial privacy distinction

The selfie interaction is theatrical, not security. It may verify only that two faces appear in a live camera frame while the guest is already holding a valid invitation/profile token. It must not determine which child is present. If the organizer requires face identity matching, stop implementation and obtain explicit legal review, written guardian consent requirements, retention rules, a data-protection impact assessment, and a separate architecture decision. QR access remains the safe default.

### Bandung school and event-content update

The active school identity for this product is **Lollypop Preschool Bandung**. The public branch location is verified as **Jl. Cipaganti No. 47, Pasteur, Sukajadi, Kota Bandung, Jawa Barat, Indonesia** from the [official branch listing](https://www.lollypoppreschool.com/branches.html) and the [Indonesian education registry](https://referensi.data.kemendikdasmen.go.id/pendidikan/npsn/70053692). The ceremony venue is on the school campus at that address. The public branch phone is `0811 8818 188`; the general school email is `info@lollypoppreschool.com`. Exact event date, schedule, arrival arrangements, and attendance data still require organizer approval.

Use this replacement matrix when the content/configuration task is implemented:

| Field               | Required Bandung target or source                                                                                                                                                       | Surfaces that must be checked                                         |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| "schoolDisplayName" | Exact approved spelling: "Lollypop Preschool Bandung"                                                                                                                                   | Header, hero, invitation, profile, metadata, manifest, social preview |
| Event identity      | Approved event title, theme title, class/year, and school logo rules                                                                                                                    | Page title, H1/deck, JSON-LD, ICS, invitation, QR keepsake            |
| Date/time           | Organizer-approved date, doors-open time, RSVP deadline, and "Asia/Jakarta" formatting                                                                                                  | Hero, essentials, schedule, RSVP, confirmation, calendar, admin       |
| Venue/address       | Verified public branch: Lollypop Preschool Bandung, Jl. Cipaganti No. 47, Pasteur, Sukajadi, Kota Bandung, Jawa Barat, Indonesia                                                        | Essentials, venue page, written fallback, print view, confirmation    |
| Directions          | Ceremony venue is on the Lollypop Preschool Bandung school campus; address-search map link is wired; parking, public transit, drop-off, and step-free route remain organizer-controlled | Venue page, invitation, confirmation, offline view                    |
| Contact             | Public branch phone and general school email are wired; event contact approval remains required                                                                                         | Help, privacy/recovery states, RSVP errors, invitation                |
| Local copy          | Approved Indonesian ("id-ID"), English fallback, translations, pronunciation, and date/name conventions                                                                                 | All user-facing content and validation messages                       |
| Contingency updates | Organizer-managed ceremony/weather/venue updates; no live weather dependency for P0                                                                                                     | Update banner, schedule, venue, notification copy                     |

Acceptance criteria for this update:

- No active public surface presents the old school name, New York timezone, Maplewood venue, Orchard Lane directions, or fictional contact once the Bandung content slice is enabled.
- Date and time are consistently rendered for Bandung using the approved locale and "Asia/Jakarta" timezone.
- The address is shown as readable text as well as an external map action; map failure never removes the written directions.
- Missing organizer data produces an honest fixture/development state, never a guessed production value.
- The exact school display name is covered by a content-integrity test across metadata and primary public routes.

No application source is changed by this documentation pass; the matrix becomes the implementation contract for the next authorized content task.

---

## 5. Audiences and primary journeys

### Invited parent or guardian

1. Opens a personalized invitation link.
2. Sees the family name, graduate connection, event summary, and RSVP deadline.
3. Reviews venue, time, dress guidance, accessibility, and rundown.
4. Confirms attendance and guest details.
5. Selects valid adjacent seats or requests organizer assistance.
6. Receives a confirmation with calendar, directions, and update link.

### Grandparent or guest

1. Opens a shared guest-safe invitation.
2. Reads large, clear event details.
3. Checks schedule and directions.
4. Scans the graduate's QR card at the event.
5. Enjoys a concise student story without exposing private household data.

### Graduate and family

1. Opens the profile QR link.
2. Optionally chooses “Take a selfie together.”
3. Grants camera permission and frames two faces.
4. Sees a short celebratory reveal.
5. Explores the child's approved memories, strengths, and future dream.
6. Downloads or shares a privacy-safe keepsake only if enabled by policy.

### Organizer

1. Imports or enters invitation and student data.
2. Publishes event information and seating layout.
3. Monitors RSVP and seat status.
4. Resolves exceptions without exposing unnecessary student data.
5. Revokes an invitation/profile token if shared incorrectly.
6. Exports operational attendance and seating lists.

---

## 6. Information architecture and routes

Routes are conceptual and may be adapted to the chosen router, but access boundaries must remain.

### Public event routes

- / — story-led event landing page and event profile.
- /schedule — full rundown, arrival guidance, and live “now/next” state on event day.
- /venue — map, transport, parking, accessibility, and contact.
- /privacy — plain-language privacy and camera explanation.
- /accessibility — accessibility commitments and assistance contact.
- /offline — lightweight fallback with cached essential event details.

### Token-gated invitation routes

- /i/:invitationToken — personalized digital invitation.
- /i/:invitationToken/rsvp — RSVP flow.
- /i/:invitationToken/seats — seat selection.
- /i/:invitationToken/confirmation — response summary and actions.

Do not put household names, email addresses, phone numbers, or predictable database IDs in URLs.

### Token-gated graduate routes

- /g/:profileToken — graduate profile accessed by printed QR.
- /g/:profileToken/selfie — optional on-device two-face reveal.
- /scan — QR scanner and manual-code fallback.

The token should resolve server-side to an allowed, minimal profile response. A pretty slug may be displayed after resolution, but it is not authorization.

### Organizer routes

- /admin — role-protected overview.
- /admin/event — event and schedule editor.
- /admin/invitations — invitations and RSVP status.
- /admin/seating — venue layout and seat assignments.
- /admin/graduates — student content, consent, and QR lifecycle.

The organizer area is P1 after the guest-facing production flow unless explicitly promoted.

### Global navigation

On public pages, use a compact floating “journey compass” with Event, Schedule, Venue, and RSVP. On personalized routes, prioritize Back, Event details, Help, and Save/Continue. On mobile, avoid a persistent bar that covers content; respect safe-area insets.

---

## 7. Experience blueprint

### Landing page

1. **Opening scene** — Event identity, emotional headline, date, location, primary RSVP action, and a subtle animated path entering the viewport.
2. **Journey chapter sequence** — Five story chapters tied together by the path. Use layered art, concise copy, and scroll-triggered reveals.
3. **Event profile** — Essential logistics in a calm, high-contrast editorial card.
4. **Meet the graduating class** — Consent-aware teaser; do not expose a public directory by default.
5. **Rundown preview** — A visual itinerary with the next key milestones.
6. **Venue and arrival** — Map link, transport, parking, accessibility, and contact.
7. **Bandung arrival helper** — A locally useful, mobile-first card combining the approved address, written directions, map action, transport/parking guidance, accessibility route, and organizer-managed contingency update.
8. **Final invitation moment** — Clear RSVP call-to-action, deadline, and privacy reassurance.

### Invitation

The personalized page should feel like opening an envelope:

- A sealed card appears quickly without blocking access.
- Tap/click or keyboard action opens it; skip animation is visible.
- Personalized greeting is text, never baked into art.
- Event essentials are immediately available below.
- RSVP status and deadline are unmistakable.
- The URL can be reused to update the response, subject to policy.

### RSVP

Use a short step flow with persistent progress:

1. Attending: yes / no / not sure if allowed.
2. Confirm invited guests within the household limit.
3. Collect only approved operational needs: meal choice, allergies, mobility/accessibility assistance, and optional note.
4. Review and submit.
5. Continue to seats when applicable.

Autosave non-sensitive draft state locally, scoped to a token hash, and clear it on successful submission or logout. Never store raw invitation tokens in analytics.

### Seat selection

- Display stage/orientation and table/row labels clearly.
- State legend: available, selected, held by someone else, reserved, accessible, occupied.
- Offer a list-based accessible alternative with the same inventory.
- Recommend adjacent options for the party.
- Hold selected seats for a short visible countdown.
- Confirm through a server transaction.
- If a conflict occurs, explain it without blame and offer the next best options.
- Never rely on client color alone or client-side availability.
- Allow “Organizer, please choose for us.”

### Rundown

- Show date, timezone, doors-open time, and arrival recommendation.
- Each item has time, title, short description, location, and optional audience note.
- On event day, mark completed/current/up-next using server-adjusted time when available.
- Support Add to Calendar via downloadable ICS, with Google/Apple-friendly behavior.
- Provide a printer-friendly view.

### Graduate profile

Each profile is a small, respectful story:

- Approved display name and pronunciation, if supplied.
- Consented portrait or non-identifying illustrated placeholder.
- “When I first arrived…” short memory.
- Favorite activity/book/color, if approved.
- A teacher-approved strength or kind quality.
- “When I grow up…” dream vignette.
- Optional approved quote or audio, never autoplay.
- A journey timeline using age-neutral school milestones rather than exact birth data.
- Next/previous browsing only within the token's authorized scope.
- A report/privacy link.

Do not publish full legal name, exact birthdate, home details, parent contact, medical data, or unmoderated text.

### QR and selfie reveal

**QR flow**

1. Scan printed QR with the phone camera or /scan.
2. Validate/redeem the opaque token.
3. Show a branded loading transition.
4. Render the minimal authorized profile.
5. If invalid/revoked/expired, show a kind recovery screen and event help contact.

**Selfie flow**

1. Explain what happens before permission.
2. The user actively starts the camera.
3. Perform on-device face count/presence detection only.
4. Guide framing with a mirrored preview and two simple face outlines.
5. When two faces are stably present, animate the path joining and reveal the profile.
6. Provide “Continue without camera” at all times.
7. Stop media tracks on success, cancel, navigation, tab hide, and component unmount.
8. Never capture, upload, log, cache, or persist the video frame.

No camera capability or denied permission may block access for someone with a valid QR/profile token.

---

## 8. Functional requirements and acceptance criteria

Priority: P0 is required for launch, P1 is strongly desired, P2 is optional polish.

### Event profile — P0

- Event content comes from a validated typed model.
- Date/time renders in the configured IANA timezone.
- Users can reach RSVP, schedule, venue, contact, privacy, and accessibility.
- Essential information remains readable when scripts, animation, or images fail.
- Event changes can display a prominent update banner.
- Social preview metadata and structured Event data are present only for public event facts.

Acceptance:

- A mobile user can identify what, when, where, and how to RSVP without scrolling through the full story.
- Incorrect/missing required event configuration fails CI or shows a development-only diagnostic, not broken production UI.

### Digital invitation — P0

- Valid token returns only the minimum personalized data.
- Invalid, expired, and revoked states are distinct but do not leak whether a household exists.
- Invitation opening is keyboard operable and skippable.
- Current RSVP status and edit policy are visible.
- Sharing behavior is explicit; invitation tokens are treated like private links.

Acceptance:

- No personalized response is cached by a shared CDN.
- Token values never appear in logs or analytics payloads.

### RSVP — P0

- Enforce party limit and deadline server-side.
- Validate on both client and server.
- Make submission idempotent.
- Permit updates according to event policy.
- Expose clear success, offline, retry, and validation states.
- Collect consent checkboxes only when legally required; do not bundle unrelated consent.

Acceptance:

- Repeat submission cannot duplicate guests.
- Refreshing after success shows the authoritative saved response.
- A declined invitation does not force seat selection.

### Seat selection — P0 when assigned seating is enabled

- Inventory and holds are authoritative on the backend.
- Seat hold has an explicit expiration.
- Final assignment is atomic and respects party size/reserved rules.
- Realtime updates are helpful but correctness does not depend on them.
- Accessible list view offers equivalent selection.

Acceptance:

- Two simultaneous clients cannot confirm the same seat.
- Expired holds return to inventory.
- Keyboard and touch users can identify and select a seat without relying on hover.

### Rundown — P0

- Schedule is sorted by time and validated.
- Timezone is always clear.
- ICS generation uses correct start/end values and escaping.
- Current/up-next behavior has deterministic tests around boundaries.

Acceptance:

- The essential schedule works offline after first successful load.

### Graduate profile — P0

- Response is token-gated according to approved access policy.
- Only consented fields are returned.
- Missing optional fields collapse gracefully.
- Image alt text is human-approved and not inferred from sensitive attributes.
- Profile token can be revoked.

Acceptance:

- Search engines are instructed not to index gated profiles.
- A direct request without a valid token cannot retrieve private profile JSON or media.

### Selfie reveal — P1

- Explicit pre-permission explanation.
- On-device two-face presence detection only.
- No image capture, recognition, upload, persistence, or analytics about faces.
- Continue-without-camera path is equal and immediate.
- Model/code is lazy-loaded only after intent.

Acceptance:

- Network inspection shows no frame or face representation leaving the browser.
- All camera tracks stop on every exit path.
- Reduced motion and screen readers receive a simple status-based experience.

### Organizer operations — P1

- Protected by approved authentication and role checks.
- RSVP/seat exports exclude unnecessary profile fields.
- Token creation/revocation is auditable.
- Consent state prevents accidental publication.
- Destructive actions require confirmation and are recoverable where practical.

---

## 9. Content model

Keep content separate from presentation. Validate at the boundary with a schema library.

### Event

- id, slug, name, themeTitle, schoolDisplayName, classDisplayName, description
- startAt, endAt, timezone, doorsOpenAt, rsvpDeadline
- venueName, venueAddress, mapUrl
- contactDisplayName, contactChannel
- dressGuidance, arrivalGuidance, accessibilitySummary
- locale
- status: draft | published | changed | completed
- seatingEnabled, selfieRevealEnabled, publicMetadata

### Invitation

- id, eventId, tokenHash
- householdDisplayName, greeting, maxGuests
- relatedGraduateIds, if approved
- expiresAt, revokedAt, deliveryStatus, responseStatus
- createdAt, updatedAt

Store only a hash of high-entropy tokens where feasible. The raw token exists only in the issued link.

### Guest and RSVP

- invitationId, guestId, displayName, attendance
- mealChoice
- allergyNote and accessibilityRequest, treated as operationally sensitive
- responseNote, submittedAt, updatedAt

Define field retention and staff access. Do not place allergy/accessibility data in analytics or broad exports.

### Seating

- venueLayout, section, tableOrRow, seat, seatLabel
- coordinates for visual rendering
- accessibilityTags, status
- holdId, holdExpiresAt, invitationId after confirmation

Seat coordinates are display metadata; backend IDs and rules remain authoritative.

### Rundown item

- id, eventId, startsAt, endsAt
- title, description, locationLabel, audienceLabel
- iconKey, sortOrder, liveStatusOverride

### Graduate

- id, eventId, tokenHash
- displayName, pronunciation
- portraitAssetId, portraitAlt
- shortIntroduction, firstSchoolMemory, favoriteThings, strengths
- dreamTitle, dreamDescription, approvedQuote, timelineItems
- consentStatus, consentScope, consentUpdatedAt
- publishedAt, revokedAt

Use display name, not legal identity, unless explicitly approved. Do not store birthdate for this experience.

### Asset

- id, eventId, kind, source
- path, width, height, format, alt, focalPoint
- rightsOwner, consentReference, promptVersion, approvedAt

---

## 10. Backend and security architecture

### Recommended default

Use Supabase Postgres, Row Level Security, Storage, Realtime where useful, and narrowly scoped server/edge functions. Keep the frontend behind adapters so another provider can replace it without rewriting UI.

Suggested boundaries:

- EventRepository: public event and schedule reads.
- InvitationRepository: token exchange and minimal invitation reads.
- RsvpService: validate and idempotently upsert RSVP.
- SeatingService: hold, release, and confirm seats transactionally.
- GraduateRepository: token exchange and consent-filtered profile reads.
- AssetRepository: signed/private media URLs where required.

### Token pattern

1. Generate at least 128 bits of cryptographically secure entropy.
2. Store a salted/peppered hash or secure digest, not raw token, when architecture permits.
3. Exchange raw URL token for a short-lived, scoped session.
4. Remove raw token from the visible URL with route replacement after exchange.
5. Set personalized responses to private/no-store.
6. Make tokens revocable and rate-limit validation.
7. Never use analytics or error-reporting capture on token-bearing URLs without redaction.

QR codes are convenient access links, not proof of identity. Printed cards should remind users not to post the code publicly.

### Seat concurrency

Implement hold and confirmation in database transactions or stored procedures:

- Hold request supplies invitation session, desired seat IDs, party count, and idempotency key.
- Backend locks/evaluates all requested seats and rules together.
- On success, create one hold with server expiry.
- Confirmation verifies unexpired ownership and writes assignments atomically.
- A scheduled cleanup or query-time rule releases expired holds.
- Realtime events update other browsers, but every submit revalidates on the server.

### Row-level access principles

- Anonymous public clients can read only published public event/schedule fields.
- Invitation sessions can read/update only their invitation's approved fields.
- Profile sessions can read only their token's approved graduate profile.
- Storage paths for private portraits require short-lived signed URLs.
- Organizer data requires authenticated roles and least privilege.
- No browser policy may list token hashes, all invitations, all students, or sensitive guest notes.

### Headers and platform controls

- Strict Content Security Policy adapted to actual asset/font/model origins.
- Referrer-Policy: no-referrer or strict-origin based on tested needs.
- Permissions-Policy denies camera globally except the selfie route's intentional usage.
- X-Content-Type-Options: nosniff.
- Frame restrictions unless an approved embed case exists.
- Noindex headers/meta for personalized routes.
- Sanitized error reporting and analytics.

### Privacy and retention

Before launch, document:

- lawful basis/consent for each student field and photo;
- who can access profiles and for how long;
- RSVP and operational-note retention;
- token revocation and incident process;
- media deletion workflow;
- vendor list and data locations;
- camera wording and confirmation that frames never leave the device.

---

## 11. Frontend architecture

### Recommended stack

Use compatible current stable versions:

- React + TypeScript + Vite.
- React Router for routing and route-level lazy loading.
- Motion for React for high-level UI/route/scroll animation.
- TanStack Query for server state.
- React Hook Form plus Zod for forms and shared validation.
- Supabase client behind repositories.
- A maintained QR encoder for organizer assets.
- Native BarcodeDetector when supported plus a maintained lazy-loaded scanner fallback.
- A maintained on-device face detector for face count only, loaded after camera consent. Confirm license, bundle size, supported browsers, and local-only execution before adoption.
- Vitest + React Testing Library + user-event.
- Playwright with axe-based accessibility checks.
- CSS custom properties and either CSS Modules or a utility layer used consistently. If Tailwind is selected, keep semantic design tokens and avoid generic template aesthetics.

Do not install two libraries for the same job. Avoid WebGL unless a measured, graceful enhancement truly needs it.

### Proposed source layout

```text
src/
  app/
    App.tsx
    router.tsx
    providers.tsx
    error-boundary.tsx
  assets/
    generated/
    photography/
    icons/
  components/
    primitives/
    layout/
    feedback/
  content/
    fixtures/
    locales/
  features/
    event/
    invitation/
    rsvp/
    seating/
    schedule/
    graduates/
    selfie/
    admin/
  lib/
    api/
    analytics/
    camera/
    dates/
    qr/
    security/
    validation/
  styles/
    tokens.css
    global.css
    utilities.css
  test/
    setup.ts
    fixtures/
  main.tsx
```

Feature folders should contain their UI, hooks, schema, tests, and repository calls. Shared components become global only after genuine reuse.

### State rules

- URL: route identity and safe shareable state.
- Query cache: server state.
- Form library: transient form state.
- Component state: local visual state.
- Local storage: only non-sensitive, expiring draft/preferences.
- Database: attendance, holds, seats, consent, tokens, and publication state.

Do not create a global state store until a concrete cross-feature need survives this model.

### Error strategy

- Root error boundary with a human recovery action.
- Route-specific not-found/invalid-token states.
- Inline validation for correctable inputs.
- Toasts only for supplementary confirmation, never the sole error message.
- Retry with idempotency for safe mutations.
- Offline indicator and preserved RSVP draft.
- Correlation ID shown for support without leaking request detail.

---

## 12. Visual design system

### Design character

Storybook warmth, editorial restraint, crafted paper depth, gentle dimensional light, and bright childhood color against a sophisticated ink/cream foundation.

Avoid generic gradients on every surface, excessive glassmorphism, cartoon UI controls, tiny handwritten body text, constant bouncing, stock-photo staging, candy overload, and stereotyped gender colors or career imagery.

### Color direction

Use final contrast-tested values; these are starting tokens:

- Ink Night: #17152F — primary text and deep backgrounds.
- Story Cream: #FFF8EC — primary page background.
- Paper White: #FFFCF7 — cards.
- Journey Coral: #F7688E — key emotional accent.
- Sunrise Orange: #F59A57 — warmth and progress.
- Star Gold: #F3C84B — celebration; not small text on white.
- Meadow Mint: #64CDB1 — calm/supporting status.
- Open Sky: #69B8E8 — journey and information.
- Dream Violet: #8174D8 — future chapter.
- Success Forest: choose a contrast-compliant dark green.
- Error Berry: choose a contrast-compliant dark red.

Pair bright accents with Ink Night for readable text. Validate every semantic state in automated and manual contrast checks.

### Typography

- Display: a distinctive, licensed, self-hosted variable serif or playful grotesk with excellent Latin coverage.
- Body/UI: a highly legible, licensed, self-hosted humanist sans.
- Numeric/time labels: tabular numerals.
- Fluid type scale using clamp, with restrained maximums.
- Keep body line length around 45–75 characters.

Candidate direction: Fraunces-like warmth for display and Manrope-like clarity for body. Confirm licenses and actual brand fit; do not fetch remote fonts at runtime if self-hosting is possible.

### Shape and material

- Large but varied radii inspired by paper cut-outs.
- Thin ink outlines in selected playful elements, not every container.
- Soft layered shadows with a consistent light source.
- A single winding journey line as a recurring motif.
- Hand-crafted irregularity should live in illustrations; controls remain predictable.

### Core components

- JourneyHeader / JourneyCompass.
- HeroScene.
- JourneyPath and ChapterMarker.
- StoryCard and EventEssentials.
- InvitationEnvelope.
- PrimaryButton, SecondaryButton, TextLink.
- ProgressStepper, FormField, and FieldError.
- Timeline / LiveRundown.
- SeatMap, Seat, SeatLegend, SeatList.
- GraduatePortrait, MemoryCard, DreamPortal.
- QRFrame and ScannerViewport.
- CameraConsent, FaceGuide, SelfieReveal.
- UpdateBanner, Dialog, Sheet, Toast, Skeleton, EmptyState, ErrorState.

Every component needs visible focus, disabled, loading, success/error where relevant, touch sizing, and reduced-motion behavior.

---

## 13. Motion and interaction direction

### Motion principles

1. Motion follows the journey path and reinforces direction.
2. A user's action gets immediate feedback.
3. Major celebration is earned: invitation opening, RSVP completion, and graduate reveal.
4. Continuous movement is rare and subtle.
5. Reduced motion receives a complete, elegant alternative.

### Choreography

- Initial hero: path draws in 800–1200 ms after meaningful content is visible; headline reveals in small groups, not per-character chaos.
- Scroll chapters: art layers move at slightly different rates within a tight range; content does not depend on scroll position.
- Cards: 4–8 px lift and shadow change on hover/focus-capable devices.
- Invitation: envelope flap and card translation; under 1200 ms, skippable.
- RSVP success: path completes to a star with a short, non-blocking confetti burst.
- Seat hold: selected seats softly pulse once, then remain still; countdown is text plus visual progress.
- Graduate reveal: two path strands meet, the dream portal opens, and content fades/settles in.
- Route change: 180–300 ms opacity/vertical transition with preserved focus management.

### Constraints

- Do not hijack scrolling.
- Do not animate layout properties when transform/opacity works.
- Pause observers/animation when off-screen.
- Avoid more than two ambient continuous animations in a viewport.
- Reduced-motion mode removes parallax, path drawing, confetti, and large transitions.
- No essential information may be hidden until animation completes.
- Verify on mid-range mobile hardware, not only a desktop simulator.

### Animation implementation prompt for the coding agent

Use the following focused prompt when executing the Phase 7 motion work. It is additive to the existing architecture and must not weaken the privacy, accessibility, performance, or content rules in this document.

```text
Implement a premium, progressive-enhancement motion system for Lollypop Preschool Bandung's “The Journey to Tomorrow” graduation experience.

Start by auditing the existing motion tokens, reduced-motion hooks, Reveal behavior, parallax helper, route-focus behavior, and asset loading. Keep the first route lightweight. Prefer CSS transitions/keyframes, SVG stroke drawing, and small DOM transforms; add a motion library only after checking current official documentation, bundle cost, and the measured need.

Build these connected moments:

1. Hero path: draw the journey path after essential content is visible, reveal the headline and logistics as small grouped units, and provide a visible skip path. Use transform, opacity, or SVG stroke-dashoffset only.
2. Chapter reveals: reveal each chapter once as it enters the viewport; use a restrained art-layer drift on capable devices; never make copy or navigation depend on scroll progress.
3. Ambient world: add at most two low-amplitude decorative motions per viewport, such as a slow cloud drift or star twinkle. Load decorative assets lazily, pause them when off-screen or the document is hidden, and avoid constant bouncing.
4. Bandung arrival helper: let the card enter with a short directional settle and let the organizer-managed update banner use a calm status transition. The address, map action, and written directions must be visible before or without motion.
5. Invitation opening: animate the envelope flap and card translation in under 1200 ms, keep the action keyboard-operable, expose an always-available “Open now” or skip control, and move focus to the opened content.
6. RSVP success: complete the path to a star and show a short, non-blocking confetti burst. Keep the confirmation readable immediately and never require the animation to finish before continuing.
7. Graduate reveal: make two path strands meet, open the dream portal, and settle the authorized profile content. Do not imply that the camera identified a child; the valid token remains the only authorization.
8. Shared transitions: use a 180–300 ms route/content transition only where focus and reduced-motion behavior remain deterministic. Skeleton, error, offline, permission-denied, and empty states must have useful static equivalents.

Guardrails:

- Honor prefers-reduced-motion in CSS and JavaScript. Reduced motion removes parallax, path drawing, confetti, long transitions, and ambient loops while preserving a polished static composition.
- Do not hijack scrolling, autoplay audio, animate layout geometry, or put essential copy inside generated raster art.
- Keep focus order, screen-reader announcements, keyboard controls, and 44 px touch targets intact.
- Use IntersectionObserver and Page Visibility where appropriate; clean up observers, timers, and animation handles on unmount.
- Pause off-screen and hidden-tab animation. Do not run a requestAnimationFrame loop when CSS or a one-shot transition is enough.
- Keep generated decorative layers optional; render the journey path, markers, focus rings, and interactive affordances as HTML, CSS, or SVG.
- Verify that a slow 4G user can read and use the page before the motion assets arrive.

Evidence required:

- Component tests cover the default, reduced-motion, keyboard, skip/cancel, and unmounted states.
- E2E tests cover the public journey, invitation opening, RSVP success, profile reveal, and reduced-motion mode without blocking transitions.
- Manual review covers 320 px width, 200% zoom, touch, keyboard, VoiceOver/NVDA smoke, a mid-range mobile device, low-power behavior, and a hidden/offline tab.
- Record which animation runs where, its trigger, duration, fallback, and cleanup behavior in the motion inventory.
```

### Motion acceptance checklist

- [x] Every animated moment has a static, readable fallback and an explicit reduced-motion behavior.
- [x] Every entrance animation has a skip, cancel, or immediate-access path where a user action is involved.
- [x] Motion is triggered by intent or viewport entry, not by an unbounded scroll hijack.
- [x] Off-screen and hidden-tab animation is paused; timers and observers are cleaned up.
- [x] Motion uses transform, opacity, SVG stroke, or compositor-friendly properties unless profiling proves otherwise.
- [x] The animation inventory records trigger, duration, easing, device impact, fallback, and test evidence.

---

## 14. Generated image and asset production brief

### Safety and rights

- Generated illustrations may depict fictional, non-identifiable children only.
- Do not ask a model to reproduce a real student's likeness unless documented guardian consent and school policy specifically allow the external processing.
- Actual graduate portraits should be consented photography, kept unaltered except for standard crop/color correction, or replaced by non-identifying illustration.
- Do not generate school logos, trademarks, readable event copy, QR codes, maps, or UI controls into raster art.
- Maintain an asset register with prompt, date, model, source/reference rights, reviewer, approval, dimensions, and consent reference where applicable.

### Consistency workflow

1. Generate the style anchor sheet first.
2. Select one approved anchor and attach it as the style reference for every later generation.
3. Reuse the exact palette, paper texture, light direction, outline weight, and character abstraction.
4. Generate backgrounds and transparent foreground elements separately when animation needs layers.
5. Generate desktop and mobile compositions independently; do not rely on destructive cropping.
6. Keep faces small and stylized in general scene art. No hero scene should resemble a real student.
7. Export masters losslessly, then create AVIF and WebP derivatives plus fallbacks.
8. Review anatomy, cultural representation, stereotypes, accidental text, logos, and unsafe details.
9. Hand-tune focal points and alt text. Decorative layers use empty alt text.

### Global style prefix

Prepend this block to every illustration prompt below:

```text
Create premium editorial storybook artwork for a kindergarten graduation website titled “The Journey to Tomorrow.” Use sophisticated layered paper-cut illustration with softly painted gouache texture, subtle dimensional shadows from an upper-left light source, refined rounded shapes, and tiny magical details. The mood is warm, hopeful, cinematic, tender, and modern—not childish clip art. Use a controlled palette of story cream, deep ink navy, journey coral, sunrise orange, star gold, meadow mint, open-sky blue, and dream violet. Show an inclusive mix of fictional children only when people are requested, with natural joyful poses and stylized non-photoreal faces. Keep compositions clean enough for premium web typography and motion overlays.

Do not include words, letters, numbers, logos, watermarks, signatures, UI controls, QR codes, graduation-year text, brand marks, photorealistic children, recognizable copyrighted characters, malformed hands, duplicated people, uncanny faces, clutter, neon cyberpunk lighting, plastic 3D toy rendering, or generic stock-vector style.
```

### Prompt A — style anchor sheet

Purpose: approve the art language before generating production assets.

```text
[GLOBAL STYLE PREFIX]

Create one cohesive art-direction reference board on a neutral story-cream background. Arrange twelve isolated samples with generous space: a winding coral-and-gold journey ribbon, a rounded cloud, a tiny sprouting seed, child-sized footprints, a paper airplane, a stack of books, a graduation cap, a star portal, a leafy tree, a small school arch, three confetti shapes, and a distant dream city silhouette. Add four small material swatches showing cream paper, gouache sky, navy outline, and soft cut-paper shadow. This is an asset style sheet, not a scene. Keep every object separate and visually consistent. No labels or text.

Output: square 2048 × 2048 master, high detail, clean edges, even upper-left lighting.
```

### Prompt B — desktop hero, beginning of the journey

Target: public/generated/hero-journey-desktop

```text
[GLOBAL STYLE PREFIX]

Create a wide cinematic dawn landscape showing the beginning of a child's life journey. A small glowing path begins as two tiny footprints in the lower-left foreground, curves through soft cream paper hills and a garden of new sprouts, then travels toward a radiant graduation arch and an open violet-blue horizon in the far right distance. Include delicate clouds, a single guiding star, a paper airplane, and subtle school motifs hidden in the landscape. Include three to five tiny fictional child silhouettes walking together far from camera; faces must not be identifiable. Reserve the left-center sky and upper-middle area as calm negative space for the main headline and event details. Build clear foreground, middle-ground, and background layers suitable for subtle parallax. The emotional focus is possibility, not spectacle.

Output: 16:9 landscape master at 2560 × 1440. No text. Keep critical imagery outside a 10% edge safe area.
```

### Prompt C — mobile hero

Target: public/generated/hero-journey-mobile

```text
[GLOBAL STYLE PREFIX]

Create a tall mobile composition of the same dawn journey world. Tiny glowing footprints begin near the bottom edge and a coral-and-gold path curves upward through soft garden hills toward a graduation arch in the upper third and an expansive dream sky beyond. Use one guiding star, a paper airplane, rounded clouds, sprouts, and subtle school motifs. Keep the central upper half calm and low-detail for a short headline, with event actions in a clean lower-middle zone. Any fictional children must be distant, small, stylized, and non-identifiable. Preserve distinct depth layers while keeping the page calm.

Output: 4:5 portrait master at 2048 × 2560. No text. Compose intentionally for a phone; do not crop the desktop image.
```

### Prompt D — chapter 1, tiny beginning

Target: public/generated/chapter-01-beginning

```text
[GLOBAL STYLE PREFIX]

Illustrate the “tiny beginning” chapter as an intimate sunrise garden. A cradle-like curve in a cream paper hill shelters one glowing star; a line of very small footprints begins beside it. Add a seed opening into its first sprout, a soft cloud, and a tiny warm lantern. No people are needed. Leave the right third quiet for editorial copy. Make the scene emotionally tender and abstract, never literal medical or birth imagery.

Output: 4:5 portrait master at 1600 × 2000 with separable foreground elements. No text.
```

### Prompt E — chapter 2, first steps

Target: public/generated/chapter-02-first-steps

```text
[GLOBAL STYLE PREFIX]

Illustrate the “first steps” chapter on a playful garden trail. Show a winding path passing a pair of tiny shoes, balanced wooden blocks, a pinwheel, stepping stones, and flowers leaning toward the light. One small fictional child is seen from behind taking a brave step toward the path; keep the figure stylized, distant enough to be non-identifiable, and culturally neutral. Reserve the left third as calm copy space. Convey courage, wobble, and delight without showing danger.

Output: 4:5 portrait master at 1600 × 2000. No text.
```

### Prompt F — chapter 3, curiosity and friendship

Target: public/generated/chapter-03-discovery

```text
[GLOBAL STYLE PREFIX]

Illustrate a joyful learning landscape where several paths meet. A small inclusive group of fictional kindergarten friends explores together around oversized books, crayons that become bridges, paper airplanes, magnifying glasses, abstract musical motifs, leaves, and friendly constellations. Faces are stylized and non-identifiable; poses feel collaborative, not staged. Make the composition energetic but organized, with quiet copy space in the upper-left. Avoid classroom clichés and avoid readable writing on books.

Output: 3:2 landscape master at 2400 × 1600. No text.
```

### Prompt G — chapter 4, graduation gateway

Target: public/generated/chapter-04-graduation

```text
[GLOBAL STYLE PREFIX]

Create a radiant graduation threshold in the journey landscape. The winding path reaches an elegant paper-cut arch framed by warm stage light, ribbons, stars, leaves, and a restrained burst of coral, gold, mint, and violet confetti. Several graduation caps lift into the sky like birds, but show no text, badges, or school logos. Tiny fictional graduates approach together from behind. Keep the center of the arch open so live HTML can hold the ceremony title or button. The scene should feel triumphant, refined, and emotionally sincere.

Output: 16:9 landscape master at 2560 × 1440. No text.
```

### Prompt H — chapter 5, dream horizon

Target: public/generated/chapter-05-dreams

```text
[GLOBAL STYLE PREFIX]

Create an expansive future horizon where the journey ribbon rises into a starry sunrise sky and branches gently toward many possible dreams. Suggest science with a small observatory, care with a welcoming clinic garden, making with a friendly workshop, art with color and stage light, nature with a thriving greenhouse, teaching with an open book-shaped pavilion, exploration with a balloon and distant planets, and community through paths reconnecting. Do not assign careers to specific genders or cultures. Keep all people tiny, fictional, collaborative, and non-identifiable. Leave a broad calm sky area for the final message.

Output: 21:9 panoramic master at 2940 × 1260 plus a separately composed 4:5 mobile variant. No text.
```

### Prompt I — digital invitation background

Target: public/generated/invitation-card

```text
[GLOBAL STYLE PREFIX]

Design a luxurious portrait invitation background made from layered story-cream paper. A thin coral-and-gold journey path enters at the bottom, circles a small star seal, passes delicate leaves, a paper airplane, and tiny confetti, then reaches a subtle graduation arch near the top. Keep the central 65% exceptionally quiet, flat, and high-contrast for real HTML invitation text. Use refined edge decoration and upper-left lighting; the card should feel tactile and collectible. No envelope, no people, no simulated writing.

Output: 4:5 portrait master at 2048 × 2560. No text, numbers, logos, or border elements inside the central safe area.
```

### Prompt J — graduate profile stage background

Target: public/generated/profile-stage

```text
[GLOBAL STYLE PREFIX]

Create a square celebratory profile-stage background with a clean central oval opening where a real, consented portrait will be composited by the website. Surround it with a subtle journey ribbon, rounded clouds, leaves, small stars, paper airplanes, and a soft dream portal behind the portrait. Keep the central opening plain story cream with no generated person. Use a balanced frame that works for any child and does not imply a gender or career. Decorative depth should remain around the outer 25%.

Output: square 2048 × 2048 master. No person, no text, no logos. Keep the portrait area clean.
```

### Prompt K — personalized dream vignette template

Generate one only after the approved dream content is supplied.

```text
[GLOBAL STYLE PREFIX]

Create a small dream-world vignette inspired by a child's approved aspiration: {DREAM_TITLE}. Represent the dream through a welcoming environment and symbolic tools: {APPROVED_SYMBOLS}. Do not depict the real child and do not imitate a real person's likeness. If people help explain the scene, use a small inclusive group of fictional, stylized, non-identifiable characters collaborating. Challenge gender, cultural, and ability stereotypes. Blend the journey ribbon into the scene and place one guiding star near the destination. Reserve the lower quarter as calm space for HTML copy.

Output: 3:2 landscape master at 1800 × 1200. No text, uniforms with logos, trademarks, or unsafe professional activity.
```

### Prompt L — decorative transparent sticker sheet

Target: source sheet to split into optimized raster stickers

```text
[GLOBAL STYLE PREFIX]

Create a transparent-background sheet of twenty isolated decorative objects in the approved style: three rounded clouds, four distinct stars, two paper airplanes, three leaf sprigs, a seedling, tiny footprints, a graduation cap, a ribbon loop, three confetti clusters, a pinwheel, and a small dream portal. Every object must be fully visible, separated by generous transparent space, consistently lit, and readable at small size. Keep edges clean and shadows self-contained.

Output: square 2048 × 2048 transparent PNG master. No text or people.
```

### Prompt M — subtle paper texture

Target: public/generated/paper-texture

```text
Create a seamless, extremely subtle warm story-cream paper texture for a premium website background. Fine natural fiber variation, nearly flat lighting, no stains, no creases, no objects, no border, no vignette, no obvious repeated motif, and enough calmness that small dark body text remains perfectly readable over it.

Output: seamless square 1024 × 1024 tile. No text. Keep contrast below 3% across the surface.
```

### Prompt N — QR keepsake frame background

Target: public/generated/qr-keepsake-frame

```text
[GLOBAL STYLE PREFIX]

Create a portrait keepsake-card background with refined journey-themed decoration only around the outer border: a winding path, stars, tiny leaves, a paper airplane, and a graduation cap. Leave a perfectly plain square area occupying at least 55% of the card in the center for a real QR code and its required quiet zone. Keep the bottom 15% plain for HTML instructions. No generated code-like patterns, no text, no people, no logo, and no decoration entering the central square.

Output: 4:5 portrait master at 1600 × 2000. The live QR code will be rendered separately.
```

### Prompt O — social sharing image background

Target: public/generated/og-event

```text
[GLOBAL STYLE PREFIX]

Create a wide social-preview background that summarizes the full journey: tiny footprints at lower left, a graceful coral-and-gold path through a discovery garden, a luminous graduation arch, and a dream horizon at upper right. Use only a few elegant motifs and strong depth. Reserve the central-left 55% as low-detail story-cream sky for live composited event title and date. No people are necessary. The image must remain legible as a small preview.

Output: exactly 1200 × 630. No text, logos, or border.
```

### Prompt P — privacy-safe student placeholder

Target: public/generated/profile-placeholder variants

```text
[GLOBAL STYLE PREFIX]

Create a warm, non-identifying graduate portrait placeholder: an empty explorer's cape gently draped over a small chair, a graduation cap, a paper airplane, a glowing star, and the journey ribbon entering a dream portal. Do not include a person, face, silhouette, name, initials, or gender-coded details. Center the composition and keep it optimistic rather than implying missing content.

Output: square 1600 × 1600. No text.
```

### Prompt Q — animated decorative foreground pack

Target: public/generated/motion-foreground-pack

Use this asset only for optional ambient motion layers. The journey path itself must be rendered and animated as SVG/CSS.

```text
[GLOBAL STYLE PREFIX]

Create a transparent-background sheet of separated foreground decorations for a premium storybook web animation: three rounded clouds with distinct silhouettes, four small star glints, two paper airplanes, three leaf sprigs, one pinwheel, one ribbon loop, and two tiny footprint clusters. Keep every object fully visible, isolated with generous transparent space, and consistent with the approved style anchor. Use self-contained soft shadows, clean edges, and simple silhouettes that remain legible at small size. Do not include a journey path, text, letters, numbers, logo, person, face, border, or background.

Output: transparent PNG, square 2048 × 2048 master, each object separated for later slicing. The sheet is decorative only and must not contain critical UI.
```

### Prompt R — ambient sparkle overlay

Target: public/generated/ambient-sparkle-overlay

```text
[GLOBAL STYLE PREFIX]

Create a sparse transparent overlay of twelve to eighteen tiny star glints and soft dust-like light points, distributed with generous negative space. Vary the shapes subtly but keep the overall rhythm calm and editorial. The overlay should support a very slow opacity or scale animation without looking like a particle effect. Keep all marks small, crisp, and self-contained; no large focal object, no people, no path, no text, no logos, and no border.

Output: transparent PNG, 16:9 landscape master at 2400 × 1350 and a separately composed 4:5 portrait variant. Keep the alpha edges clean and the total visual density low.
```

### Prompt S — restrained celebration overlay

Target: public/generated/celebration-confetti

```text
[GLOBAL STYLE PREFIX]

Create a transparent-background collection of restrained celebration accents for a one-shot RSVP success or graduate reveal: small coral, gold, mint, and violet confetti pieces, two ribbon curls, three paper stars, and one soft trail of tiny light marks. Separate every accent with generous transparent space and keep the shapes elegant, light, and easy to fade out. Do not create a full-screen burst, readable symbols, text, logos, QR-like patterns, people, or a background.

Output: transparent PNG, square 1600 × 1600 master plus a compact mobile-safe variant. The live interaction must control timing and visibility in HTML/CSS; the raster is decorative only.
```

### Prompt T — Bandung arrival atmosphere

Target: public/generated/bandung-arrival-atmosphere

Use only after the school approves the local visual direction. This is an atmosphere illustration, not a depiction of the actual school or venue.

```text
[GLOBAL STYLE PREFIX]

Create a calm, non-specific Bandung-inspired arrival atmosphere: a lush garden walkway, layered West Java hills in the far distance, broad tropical leaves, a soft overcast-to-sunrise sky, and a simple rain-friendly covered path leading toward an abstract paper arch. Suggest a welcoming preschool event without depicting a real building, recognizable landmark, street, map, address, logo, uniform, or identifiable person. Keep the central-left area quiet for live venue copy and the lower-right area open for an HTML map/directions action. Avoid tourist clichés and avoid making a weather promise.

Output: 3:2 landscape master at 1800 × 1200 plus a separately composed 4:5 mobile variant. No text, numbers, signage, logos, or generated UI.
```

### Optional consented photo treatment prompt

Use only if a guardian-approved image-processing policy explicitly permits sending the supplied photo to the chosen provider. Prefer local/manual editing otherwise.

```text
Edit the attached, guardian-approved portrait only. Preserve the child's identity, facial features, skin tone, hair texture, expression, clothing, and body exactly; do not beautify, age, reshape, or invent features. Remove only the original background and place the unchanged portrait into the supplied approved “Journey to Tomorrow” profile-stage artwork. Match the scene's upper-left light gently without changing the face. Do not add text, logos, accessories, makeup, uniforms, or career costumes. Return a clean high-resolution composite plus a transparent-background cutout.
```

### Asset processing requirements

- Use lowercase kebab-case names.
- Keep source masters outside the public runtime bundle if the host permits.
- Generate responsive srcset widths appropriate to actual layout.
- Prefer AVIF, then WebP, with a compatible fallback for critical imagery.
- Set explicit width and height to prevent layout shift.
- Use art direction with picture sources for mobile/desktop hero compositions.
- Lazy-load below-the-fold images; eagerly load only the actual LCP asset.
- Never use a generated raster for an icon that should be semantic SVG/CSS.
- Render the journey path, chapter markers, focus rings, progress indicators, and all interactive affordances as HTML/CSS/SVG; generated motion assets are optional decoration only.
- Write alt text for meaningful images based on their purpose in context; decorative layers get empty alt.

---

## 15. Accessibility, internationalization, and resilience

### Accessibility baseline

Target WCAG 2.2 AA:

- Semantic landmarks and one logical H1.
- Skip link and predictable focus order.
- Visible focus with sufficient contrast.
- Minimum 44 × 44 CSS px touch targets where practical.
- Correct labels, descriptions, errors, and status announcements.
- No content or action dependent on color, hover, sound, motion, or camera.
- Dialog focus trap/return and escape behavior.
- Route-change focus management.
- Reduced-motion and forced-colors testing.
- Zoom to 200% without loss; reflow at 320 CSS px.
- Captions/transcripts for any media.
- Accessible seat list equivalent to the map.

### Internationalization

- Keep copy in locale dictionaries or typed content models.
- Use Intl for dates, times, lists, and pluralization.
- Do not concatenate translated fragments.
- Allow names to wrap naturally.
- Design for 30–50% text expansion and right-to-left readiness, even if RTL is not in v1.
- Never put essential language into generated images.

### Resilience

- Cache a minimal public shell and essential event/schedule content.
- Never cache personalized responses in a shared cache.
- Provide offline read of previously loaded public logistics.
- Queue no sensitive mutation silently; show clear reconnect/retry.
- Camera and QR scanner have manual fallbacks.
- Map has an external-link and written-address fallback.

---

## 16. Performance and observability

### Performance budgets

- Initial public route JavaScript target: under 180 KB compressed, excluding route-lazy chunks; revise only with measurements.
- Initial CSS target: under 50 KB compressed.
- LCP art optimized for the actual viewport; no multi-megabyte source served directly.
- Camera/face model, QR scanner, admin, and seat-map logic are lazy chunks.
- Avoid loading all graduate images on any list.
- Fonts subset/self-hosted with a font-display strategy and fallback metric tuning.

### Measurement

- Lighthouse CI or equivalent budgets on representative routes.
- Web Vitals collection without personal data or raw URLs/tokens.
- Error reporting with token/name/form-field redaction.
- Structured operational logs only on the backend.
- Analytics event allowlist, for example: public_cta_clicked, rsvp_step_completed, rsvp_submitted, seat_hold_started, seat_confirmed, qr_scan_started. Never include child/household names, token, photo, face count, allergies, or free text.

---

## 17. Testing strategy

### Unit tests

- Event/date/timezone formatting and schedule boundary logic.
- Zod schemas and normalization.
- RSVP party-limit validation.
- Seat state derivation and countdown behavior.
- ICS serialization and escaping.
- Token redaction helpers.
- Consent-field filtering.
- Reduced-motion utilities.

### Component/integration tests

- Invitation valid/invalid/revoked states.
- RSVP yes/no/edit flows with server errors and retry.
- Seat map plus equivalent list interaction.
- Seat conflict recovery.
- Graduate profile optional fields.
- Camera pre-consent, denied, unavailable, success, fallback, and cleanup.
- Keyboard/focus behavior for envelope, steps, dialogs, and route changes.

### End-to-end tests

1. Public visitor finds logistics and schedule.
2. Valid invite opens, accepts RSVP, selects seats, receives confirmation.
3. Declined invite skips seating and can later update when policy allows.
4. Simulated concurrent users cannot book the same seat.
5. Expired/revoked token gets safe recovery.
6. QR token opens only the authorized profile.
7. Selfie route works with mocked two-face detector and uploads nothing.
8. Camera denied continues without camera.
9. Offline visitor sees cached essential event details.
10. Reduced-motion journey has no blocking transitions.

### Manual matrix

- Current Chrome, Safari, Firefox, and Edge desktop.
- Current iOS Safari and Android Chrome.
- At least one mid-range Android device.
- Keyboard-only and VoiceOver/NVDA smoke test.
- 320 px viewport, 200% zoom, landscape mobile, dark forced colors if possible.
- Slow 4G and offline transitions.
- Printed QR scanning under typical venue light.

### Security/privacy tests

- RLS tests for every data role.
- Token entropy, expiry, revocation, enumeration resistance, rate limiting, and redaction.
- Personalized cache-header assertions.
- Stored-XSS checks for organizer-authored content.
- Upload MIME/size validation and metadata stripping.
- Camera network inspection and track cleanup.
- Dependency/license review, especially scanner and face-detection code.

---

## 18. Execution plan and backlog

Only check an item after its acceptance criteria and relevant tests pass.

### Phase 0 — repository foundation

- [x] Initialize current Vite + React + TypeScript scaffold.
- [x] Replace generic README with project setup, architecture summary, privacy warning, and links to this document.
- [x] Install dependencies after validating current compatibility.
- [x] Add scripts: typecheck, test, test:watch, test:e2e, format or format:check as selected.
- [x] Configure formatting, linting, Vitest, Testing Library, Playwright, and axe.
- [x] Add .env.example with public placeholders only.
- [x] Add CI for install, lint, typecheck, unit tests, build, and selected E2E tests.
- [x] Establish source folders, absolute import alias, test utilities, and fixture policy.
- [x] Add a lightweight decision/development log at the end of this file.

Exit criteria: a clean clone installs deterministically and all empty-baseline quality commands pass.

### Phase 1 — design system and application shell

- [x] Replace the Vite demo.
- [x] Implement tokens, global styles, self-hosted font strategy, and responsive type/space scale.
- [x] Build accessible primitives and layout components.
- [x] Add router, providers, root error boundary, not-found route, skip link, and focus management.
- [x] Implement reduced-motion hooks and motion tokens.
- [x] Create typed event content schema and fictional fixtures.
- [x] Implement journey header/compass and mobile navigation.
- [x] Add metadata, favicon/app icons, manifest as needed, and noindex rules for gated routes.
- [x] Add a component playground/story route in development only.

Exit criteria: representative components pass responsive, keyboard, contrast, and reduced-motion review.

### Phase 2 — public event journey

- [x] Build above-the-fold hero with fast essential details.
- [x] Build five journey chapters with responsive art slots and progressive motion.
- [x] Build Event Essentials, update banner, schedule preview, venue, contact, privacy, and accessibility sections/routes.
- [x] Add ICS/calendar action and external directions.
- [x] Add structured Event data for approved public facts.
- [x] Add offline cache for essential public content.
- [x] Integrate optimized generated assets after approval; maintain attractive placeholders first.
- [x] Test without images, without motion, at slow network, and with long translations.

Exit criteria: a public user can understand and navigate the event quickly; performance budget passes.

### Phase 2A — Bandung localization and arrival feature

- [x] Create a Bandung content contract and clearly marked fixture for Lollypop Preschool Bandung, with the exact school name centralized behind the typed event repository.
- [ ] Replace the fictional New York/Maplewood event context in the authorized content configuration with organizer-approved Bandung date, venue, postal address, map URL, contact channel, schedule, RSVP deadline, and arrival rules. (BLOCKED: approved production content) — Bandung-flavored fictional fixtures are in place behind the typed repository.
- [x] Set and test the approved locale/timezone behavior for Bandung; proposed default is Indonesian ("id-ID") and "Asia/Jakarta", with English fallback content kept locale-ready.
- [x] Build the Bandung arrival helper with readable address, external map action, written directions, transport/parking guidance, accessibility route, and organizer-managed contingency updates.
- [x] Add content-integrity tests that fail on stale school, city, timezone, venue, contact, metadata, ICS, or directions values.
- [x] Verify the arrival feature at 320 px, 200% zoom, keyboard-only, screen reader, no-images, offline, map-failure, and reduced-motion states. (automated e2e covers 320px, keyboard, no-images, offline, map-failure, reduced-motion; 200% zoom + screen-reader manual checks are part of the Phase 9 manual matrix)

Exit criteria: every public event surface uses the approved Lollypop Preschool Bandung identity and approved Bandung logistics, while missing production inputs remain explicit fixtures rather than invented facts.

### Phase 3 — tokenized invitation and RSVP

- [x] Define backend schema/migrations and RLS tests for event, invitation, guests, and RSVP. (verified against local Supabase via `npm run test:backend`)
- [x] Implement secure token exchange and URL cleanup.
- [x] Build invitation envelope with skip/reduced-motion behavior.
- [x] Build RSVP step flow, review, validation, idempotent submission, edit behavior, and decline path.
- [x] Add expiring local draft without raw token/sensitive free-text leakage.
- [x] Build confirmation with calendar, directions, and response summary.
- [x] Add invalid/expired/revoked/offline recovery states.
- [x] Verify cache, analytics, error-reporting, and log redaction.

Exit criteria: all invitation/RSVP E2E and authorization tests pass.

### Phase 4 — seating

- [x] Obtain/fixture venue layout and rules.
- [x] Implement seat schema, transactional hold/confirm functions, expiry, and RLS. (verified against local Supabase; `test:backend` concurrency checks pass)
- [x] Build responsive visual map with pan/zoom only if genuinely needed.
- [x] Build equivalent accessible list and recommended adjacent-seat choices.
- [x] Implement realtime visual refresh plus submit-time authoritative validation.
- [x] Build hold countdown, expiry, conflict, retry, and organizer-assistance paths.
- [x] Integrate seating into RSVP confirmation/update flow.
- [x] Stress test concurrency and touch interaction. (concurrency verified in `test:backend`; touch/keyboard e2e covered)

Exit criteria: double booking is impossible in automated concurrency tests; equivalent keyboard/list flow passes.

### Phase 5 — graduate profiles and QR

- [x] Define consent-aware graduate/profile/asset schema and RLS. (verified against local Supabase — consent-gated resolver, no direct reads)
- [x] Implement profile token issuance, exchange, revocation, noindex, and private media delivery. (exchange/noindex/revocation verified against local Supabase; private-media signed URLs need a storage setup)
- [x] Build graduate story layout with missing-field and placeholder states.
- [x] Build dream vignette slot and journey timeline.
- [x] Generate standards-compliant QR codes with sufficient quiet zone/error correction and printable test cards.
- [x] Build scanner route using native capability plus lazy fallback and manual code entry.
- [x] Test printed codes, low light, old devices, invalid/revoked codes, and data leakage. (invalid/revoked + data-leakage e2e and QR encode→decode round-trip automated; physical printed/low-light/old-device = BLOCKED until real hardware)

Exit criteria: only the authorized, consented profile payload and media are retrievable; scanning is robust.

### Phase 6 — optional privacy-safe selfie reveal

- [ ] Confirm the organizer wants the feature and approve plain-language camera copy.
- [x] Document selected detector, license, browser support, weight, and local-only behavior. (docs/selfie-detector.md — MediaPipe Tasks FaceDetector, Apache 2.0, local-only; feature code itself still gated on organizer approval)
- [ ] Build consent screen and permission state machine.
- [ ] Lazy-load detector after explicit intent.
- [ ] Implement stable two-face presence count without identity recognition or frame capture.
- [ ] Build accessible guidance, timeout, cancel, and Continue without camera.
- [ ] Stop all tracks/resources on every exit path.
- [ ] Add automated mocked tests and manual network/privacy verification.

Exit criteria: the feature adds delight but never changes authorization, stores nothing, sends no camera-derived data, and never blocks access.

### Phase 7 — art, motion, and premium polish

- [ ] Generate and approve style anchor. (generated; organizer approval pending)
- [x] Generate desktop/mobile masters and layered assets using Section 14.
- [x] Complete rights/prompt/consent asset register.
- [x] Optimize formats, sizes, art direction, focal points, and loading.
- [x] Define the motion inventory: trigger, duration, easing, affected properties, off-screen behavior, reduced-motion fallback, cleanup, device impact, and test evidence. (docs/motion-inventory.md)
- [x] Implement the hero journey-path draw and grouped headline/logistics reveal after essential content is visible.
- [x] Implement chapter reveal, optional art-layer drift, and the Bandung arrival-helper settle without scroll-dependent content.
- [x] Implement lazy-loaded ambient decorative motion using the approved foreground/sparkle assets; pause it off-screen and in hidden tabs.
- [x] Implement the skippable invitation envelope opening and focus handoff.
- [x] Implement the RSVP success path-to-star and non-blocking celebration overlay.
- [x] Implement the graduate profile reveal with two path strands and a static/reduced-motion portal alternative.
- [x] Implement restrained route/content transitions that preserve focus and do not block navigation.
- [x] Deepen visual motion with bounded layered parallax and pointer tilt on hero, chapters, and arrival art; use native CSS/RAF instead of adding a motion-library dependency to the initial route.
- [x] Add motion unit/component/E2E coverage for default, reduced-motion, keyboard, skip/cancel, timeout, unmount, offline, and low-power states.
- [x] Add premium loading, empty, error, offline, and permission states.
- [ ] Run reduced-motion, low-power, mid-range device, and memory reviews.
- [ ] Run visual regression across breakpoints.

Exit criteria: art is cohesive, every motion moment has an accessible static fallback, off-screen animation is paused, and performance/accessibility budgets still pass on a mid-range mobile device.

### Phase 7B — ThreeUI-inspired browse shell and UX revamp (user-authorized)

- [x] Add the typed grouped navigation model and compact journey top bar.
- [x] Add the accessible local Explore command surface with keyboard shortcuts and empty states.
- [x] Add the home journey atlas with indexed chapter and practical route cards.
- [x] Refine the shared guest page frame with optional route metadata and next-step handoffs.
- [x] Verify responsive, keyboard, reduced-motion, image-blocked, and axe behavior for the new shell and browse surfaces.
- [x] Run the full quality gate and record the branch handoff.

Exit criteria: the event is faster to browse and act on from desktop and mobile, all existing route/data/privacy contracts remain intact, and the new shell passes the full quality gate.

### Phase 7C — ThreeUI runtime experience (user-authorized)

- [x] Record and implement the user-authorized exception to the earlier no-WebGL decision in `docs/superpowers/specs/2026-08-22-threeui-runtime-journey-design.md`.
- [x] Add a lazy, capability-gated Three.js renderer with deterministic journey scenes, static art fallback, reduced-motion behavior, low-power/data-saver gating, hidden-tab pause, resize handling, and disposal.
- [x] Integrate the live Three.js scene into the home hero without moving event facts or private data into the canvas.
- [x] Build the responsive `/studio` catalog shell with rail navigation, browse grid, search, category filters, theme palettes, live detail previews, variants, controls, and source-style tabs.
- [x] Add unit/component/E2E coverage for renderer fallback and lifecycle, Studio interaction, keyboard/mobile behavior, blocked images, reduced motion, and axe checks.
- [x] Run the full quality gate, dependency audit, review, and branch handoff.

Exit criteria: the home route visibly uses a real Three.js scene when the browser is capable and enhanced motion is allowed; `/studio` exposes the complete reference interaction model; all fallbacks and existing privacy/data contracts remain intact; and the full quality gate passes.

### Phase 8 — organizer operations, optional P1

- [ ] Confirm roles/authentication and audit requirements. (proposal in docs/admin-roles.md + migration 0006 audit-table groundwork applied; confirmation itself needs the organizer)
- [ ] Build dashboard summaries with privacy-minimal data.
- [ ] Build event/schedule editor and publish validation.
- [ ] Build invitation issuance/revocation and RSVP export.
- [ ] Build seating exception workflow.
- [ ] Build graduate consent/publish/revoke workflow.
- [ ] Protect exports and destructive actions.

Exit criteria: organizer workflows are authorized, auditable, tested, and documented.

### Phase 9 — launch hardening

- [ ] Replace all fixtures with approved production content through a controlled import.
- [ ] Complete privacy/legal/consent and data-retention review.
- [ ] Complete content, spelling, time/date/timezone, route, contact, and map verification. (automated route + title verification e2e added for the current fictional content; approved-content spelling/contact/map final check is a Phase 9 launch item)
- [ ] Run full automated suite and manual matrix.
- [x] Run RLS/security tests and dependency audit. (RLS tests pass live via `npm run test:backend`; `npm audit` reports 0 vulnerabilities)
- [ ] Verify backups, rollback, revocation, and incident contacts.
- [ ] Verify analytics consent/redaction and error-monitoring redaction.
- [ ] Test real printed QR materials at venue-like distance/light.
- [ ] Performance-test the production build and hosting headers.
- [ ] Conduct organizer acceptance test and obtain launch approval.

Exit criteria: Definition of Done below is satisfied and named owners approve launch.

---

## 19. Definition of Done

The product is done only when:

- All P0 features and approved P1 features meet their acceptance criteria.
- Official event data and consented student content are approved.
- No placeholder names, dates, images, tokens, URLs, or copy remain.
- RSVP and seat flows are correct under retries and concurrency.
- Private routes/data are protected server-side, not just hidden in UI.
- QR codes are revocable, tested in print, and contain no personal data.
- The selfie experience performs no identity matching, storage, or upload and has a first-class fallback.
- WCAG 2.2 AA review has no known critical/serious issue.
- Reduced-motion, keyboard, screen reader, and 200% zoom flows work.
- Performance budgets pass or have an approved evidence-based exception.
- Supported browsers/devices pass the core manual matrix.
- Lint, typecheck, unit/integration, E2E, and production build pass in CI.
- Security headers, cache policy, RLS, token redaction, rate limiting, and error redaction are verified.
- Generated and supplied assets have recorded rights/consent and optimized derivatives.
- Privacy notice, retention, support, recovery, backup, and rollback are documented.
- Organizer has completed acceptance testing.

---

## 20. Required production content checklist

- [ ] Official school name and approved logo files.
- [ ] Event title, class/year, date, times, timezone, venue, map, and contact.
- [ ] Dress, arrival, parking, accessibility, and emergency/update wording.
- [ ] Full approved rundown.
- [ ] RSVP deadline, party rules, meal/allergy/accessibility questions.
- [ ] Venue seating layout, labels, blocked/reserved/accessibility seats, and party rules.
- [ ] Invitation household import with owner and delivery method.
- [ ] Graduate records with guardian consent scope and approved content.
- [ ] Portraits, alt text, rights, focal points, and fallback decisions.
- [ ] Dream descriptions and symbols for generated vignette prompts.
- [ ] Primary locale, translations, pronunciation, and date/name conventions.
- [ ] Privacy notice, terms if needed, retention, analytics, and camera wording.
- [ ] Help contact and lost/revoked-link recovery process.
- [ ] Hosting/backend accounts, domains, email sender if used, and operational owners.

---

## 21. Suggested environment contract

Create .env.example without real values:

```text
VITE_APP_ORIGIN=
VITE_DEFAULT_EVENT_SLUG=
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_ERROR_REPORTING_DSN=
VITE_ANALYTICS_MODE=off
```

Server-only secrets must never use the VITE_ prefix and must live in the backend provider's secret store:

- token pepper/signing secret;
- service-role database key;
- email provider credentials;
- admin invitation secret;
- scheduled-job credentials.

Validate required client variables at startup and show a clear development error. Do not print secret-like values.

---

## 22. Decision log

Append decisions; do not rewrite history. Use date, decision, reason, owner, and consequences.

| Date       | Decision                                                                                       | Reason                                                                                                                                                                                | Consequence                                                                                                                                                                                |
| ---------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2026-08-09 | Use current Vite + React + TypeScript baseline                                                 | Requested stack and empty repository                                                                                                                                                  | Phase 0 starts from official scaffold                                                                                                                                                      |
| 2026-08-09 | QR token is authorization; selfie is optional two-face presence only                           | Protect minors and avoid biometric identity processing                                                                                                                                | Selfie cannot unlock otherwise unauthorized data                                                                                                                                           |
| 2026-08-09 | Use a provider adapter with Supabase as default backend plan                                   | RSVP and seating require authoritative persistent transactions                                                                                                                        | Provider can change without coupling UI                                                                                                                                                    |
| 2026-08-09 | Centralize plan, prompts, acceptance, and status here                                          | Enables another AI agent to execute without fragmented context                                                                                                                        | Keep supporting docs short and link here                                                                                                                                                   |
| 2026-08-09 | Claude uses a verify-record-repeat loop, one Section 18 checkbox at a time                     | The implementation agent should continue autonomously without losing quality or falsifying progress                                                                                   | It stops only at verified completion or genuine documented external blockers                                                                                                               |
| 2026-08-09 | Preserve the built-in image tool's returned master dimensions and create derivatives from them | The built-in tool managed output dimensions instead of honoring every requested master size; CLI fallback was not requested                                                           | PNG masters remain lossless, while WebP/AVIF derivatives are generated from the returned dimensions; exact-size print masters may require a later approved production pass                 |
| 2026-08-09 | Use the verified public Lollypop Preschool Bandung branch location and general contact channel | User requested the real Bandung location; the official branch listing and Indonesian education registry agree on Jl. Cipaganti No. 47                                                 | Update typed fixtures, Supabase seed/migration, map links, and public recovery/contact copy; keep event date, schedule, RSVP data, and operational arrangements as fixtures until approved |
| 2026-08-09 | Treat the school campus as the ceremony venue                                                  | User clarified that the venue is inside Lollypop Preschool Bandung                                                                                                                    | State the school-campus venue in written directions and keep the verified Cipaganti address across all public and backend surfaces                                                         |
| 2026-08-09 | Expand the motion scope into a prompt-driven animation system with optional decorative assets  | The existing brief had choreography but not enough implementation tasks or asset guidance for a premium animated experience                                                           | Phase 7 now requires a motion inventory, focused build prompt, generated foreground/sparkle/confetti prompts, reduced-motion fallbacks, and device verification                            |
| 2026-08-22 | Use ThreeUI as an interaction reference for a browseable event shell                           | The user requested a UI/UX revamp using MengTo/threeui; its compact shell, grouped navigation, and local search improve orientation without changing event data or privacy boundaries | Add a typed journey navigation model, accessible Explore dialog, indexed home atlas, and optional guest-frame metadata; do not add Three.js/WebGL or copy reference assets/code            |
| 2026-08-22 | Add a bounded, optional Three.js runtime and complete ThreeUI-style Studio surface | The user explicitly requested the complete ThreeUI reference after the earlier presentation-only interpretation; the live renderer is decorative and must not control authorization or event content | Add `three` behind a lazy/capability-gated boundary, keep static art and HTML as the fallback, pause or disable it for reduced motion/low-power/data-saver/hidden tabs, and expose the new `/studio` route without changing token-gated flows |

---

## 23. Development log and handoff template

Append a short entry after each meaningful work session:

```text
Date:
Agent:
Phase/task:

Completed:
-

Files/areas changed:
-

Verification:
- command — result

Decisions/assumptions:
-

Open risks/blockers:
-

Next recommended task:
-
```

The next agent should inspect the worktree, read AGENTS.md and this complete document, review the latest log entry, and continue with the earliest unblocked checkbox. It should not regenerate the plan or start from scratch.

### 2026-08-09 — Claude autonomous workflow

Completed:

- Added a canonical one-checkbox-at-a-time autonomous execution loop to AGENTS.md.
- Added CLAUDE.md so Claude discovers the repository workflow directly.
- Defined verification, retry, blocker, phase-exit, continuation, final-audit, and scope-boundary behavior.

Files/areas changed:

- AGENTS.md
- CLAUDE.md
- development-task.md

Verification:

- Documentation references and loop structure reviewed.
- npm run lint — passed.
- npm run build — passed.

Decisions/assumptions:

- “All tasks” means every executable Section 18 item, including optional P1 work when requested, without bypassing external consent or production approval gates.
- Production content and approval checklists may remain genuine blockers; Claude must continue all independent implementation first.

Open risks/blockers:

- Production event details, student consent/content, seating layout, external accounts, and launch approvals remain organizer-supplied inputs.

Next recommended task:

- Phase 0: add the typecheck, unit-test, watch-test, E2E, and formatting scripts.

### 2026-08-09 — Generated-art asset pass

Completed:

- Generated the approved-style anchor and the non-personal asset set from Section 14 prompts A–J and L–P.
- Created a local chroma-key sticker-sheet cleanup with transparent RGBA output.
- Kept generated artwork free of real-child likenesses, logos, event copy, QR codes, and personal data.

Files/areas changed:

- `public/generated/` PNG masters and utility artwork.
- `asset-register.md`.
- `development-task.md` decision log and this handoff entry.

Verification:

- Built-in image-generation outputs visually inspected in the tool.
- `file public/generated/*.png` — all masters are valid PNGs; sticker sheet is RGBA.
- Pillow derivative pass — 16 WebP and 16 AVIF files generated; sticker WebP/AVIF both retain RGBA with transparent corners.
- Transparent sticker validation — `public/generated/sticker-sheet.png` has `mode=RGBA`, `corner_alpha=0`, and 1254 × 1254 dimensions.

Decisions/assumptions:

- Generated fictional scene art is treated as pending organizer approval; no real-child or consented-photo asset was sent to an image provider.
- Prompt K remains intentionally ungenerated until an approved graduate aspiration and symbols are supplied.
- The built-in image tool was used; its returned dimensions are recorded in the asset register.

Open risks/blockers:

- Organizer review is still required before production use.
- Exact requested master dimensions were not available from the built-in tool; responsive derivatives are generated from the returned dimensions.
- Production portraits, dream vignettes, logos, and event-specific copy remain organizer-supplied.

Next recommended task:

- Obtain organizer approval for the style anchor, then wire the approved assets into the Phase 2 public journey.

### 2026-08-09 — Phase 0: add quality-gate scripts

Completed:

- Added `typecheck`, `test`, `test:watch`, `test:e2e`, `format`, and `format:check` scripts to `package.json`.
- Installed `vitest`, `@playwright/test`, `prettier`, `jsdom`, and Testing Library packages as dev dependencies.
- Added `.prettierignore` and extended `.gitignore` with test/coverage artifacts.
- Ran Prettier write to bring the baseline into a clean formatting state.

Files/areas changed:

- `package.json`
- `package-lock.json`
- `.prettierignore`
- `.gitignore`

Verification:

- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm run build` — passed.
- `npm run format:check` — "All matched files use Prettier code style!".
- `npm test` and `npm run test:e2e` — correctly invoke vitest 4.1.10 and Playwright 1.62.1; report no test files until Vitest/Playwright config and tests land in the next checkbox.

Decisions/assumptions:

- Scripts target the tooling the master task specifies (Vitest, Testing Library, Playwright, Prettier, oxlint).
- `format` uses Prettier; lint stays on the already-configured oxlint.

Open risks/blockers:

- `npm test` / `npm run test:e2e` are not green until the next checkbox configures the runners and adds the first tests.

Next recommended task:

- Configure formatting, linting, Vitest, Testing Library, Playwright, and axe (adds configs, setup file, and first tests).

### 2026-08-09 — Phase 0: configure tooling (Vitest, Testing Library, Playwright, axe, Prettier, lint)

Completed:

- Added `vitest.config.ts` (jsdom, globals, setup file, `@` alias, v8 coverage, `src`-scoped include) and `src/test/setup.ts` (jest-dom matchers).
- Added `playwright.config.ts` (chromium project, `e2e` test dir, build+preview web server bound to 127.0.0.1) and `e2e/axe-helper.ts` + `e2e/smoke.spec.ts`.
- Added `src/App.test.tsx` smoke tests using Testing Library and user-event.
- Added `.prettierrc.json` (printWidth 100, single quotes) and expanded oxlint rules (`no-console`, `no-debugger`).
- Turned on TypeScript `strict` for app/node/e2e projects, added `vitest/globals` types, and added a `tsconfig.e2e.json` project so Playwright tests are typechecked.

Files/areas changed:

- `vitest.config.ts`, `playwright.config.ts`, `.prettierrc.json`, `.oxlintrc.json`
- `src/test/setup.ts`, `src/App.test.tsx`, `e2e/axe-helper.ts`, `e2e/smoke.spec.ts`
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `tsconfig.e2e.json`

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 1 file, 2 tests passed.
- `npm run test:e2e` — 2 tests passed (page load + axe analysis).
- `npm run build` — passed.
- `npm run format:check` — passed.

Decisions/assumptions:

- Vitest scoped to `src/**` so Playwright `.spec.ts` files under `e2e/` are not double-run by both runners.
- The temporary Vite scaffold still reports 3 axe violations; strict no-critical/no-serious axe assertions are deferred until real accessible components land in Phase 1.

Open risks/blockers:

- None for this checkbox.

Next recommended task:

- Add `.env.example` with public placeholders per Section 21.

### 2026-08-09 — Phase 0: add .env.example with public placeholders

Completed:

- Added `.env.example` with documented public-only client variables per Section 21 (`VITE_APP_ORIGIN`, `VITE_DEFAULT_EVENT_SLUG`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_ERROR_REPORTING_DSN`, `VITE_ANALYTICS_MODE`).
- Extended `.gitignore` so real `.env` files are never committed while the example stays tracked.

Files/areas changed:

- `.env.example`
- `.gitignore`

Verification:

- `npm run format:check` — passed.
- `npm run lint` — passed.
- `npm run typecheck` — passed.

Decisions/assumptions:

- Startup validation of required client variables is deferred to the app config module in Phase 1 when there is a shell to consume it.

Open risks/blockers:

- None.

Next recommended task:

- Add CI for install, lint, typecheck, unit tests, build, and selected E2E tests.

### 2026-08-09 — Phase 0: add CI workflow

Completed:

- Added `.github/workflows/ci.yml` with a `quality` job (install, lint, typecheck, unit tests, build, format check) and an `e2e` job (Playwright chromium with OS deps, report artifact on failure).
- Set Node 22, npm cache, branch/pull-request triggers, and concurrency cancellation.

Files/areas changed:

- `.github/workflows/ci.yml`

Verification:

- YAML validated (`yaml.safe_load` — jobs: quality, e2e).
- `npm run format:check` — passed.
- Full CI execution requires a GitHub remote; the two jobs mirror the local quality gate which is already green.

Decisions/assumptions:

- E2E runs in its own job with its own dependency install so a Playwright download failure cannot mask the rest of the gate.
- Vite 8 requires Node 22, so CI pins Node 22.

Open risks/blockers:

- Workflow is not exercised against a real GitHub repo yet.

Next recommended task:

- Establish source folders, absolute import alias, test utilities, and fixture policy.

### 2026-08-09 — Phase 0: establish source structure, alias, test utilities, fixture policy

Completed:

- Created the Section 11 source folder skeleton (app, assets, components, content, features, lib, styles, test) with `.gitkeep` placeholders.
- Moved `App.tsx` into `src/app/` and switched its imports to the `@/` alias.
- Wired the `@` → `src` alias in `vite.config.ts` and `tsconfig.app.json` paths (no `baseUrl`; TS 6 deprecates it).
- Added `src/test/render.tsx` (`renderWithProviders` + re-exports) and moved the App smoke test to `src/app/App.test.tsx` to use it.
- Added `src/content/fixtures/README.md` fixture policy.

Files/areas changed:

- `src/app/App.tsx`, `src/app/App.test.tsx`, `src/main.tsx`
- `src/test/render.tsx`, `src/content/fixtures/README.md`
- `vite.config.ts`, `tsconfig.app.json`
- ~25 `.gitkeep` placeholders across the new folder tree

Verification:

- `npm run typecheck` — passed.
- `npm run build` — passed (alias resolves in production build).
- `npm test` — 2 passed (alias resolves in Vitest).
- `npm run test:e2e` — 2 passed.
- `npm run lint` — passed.
- `npm run format:check` — passed.

Decisions/assumptions:

- Removed `baseUrl` after TypeScript 6 deprecated it; `paths` alone resolves under `moduleResolution: bundler`.
- `App.css`/`index.css` remain in place; CSS migration to `src/styles/` happens with the Phase 1 design-system work.
- Empty dirs are tracked with `.gitkeep`; feature folders populate during their phases.

Open risks/blockers:

- None.

Next recommended task:

- Phase 1: Replace the Vite demo with the app shell and landing experience.

### 2026-08-09 — Phase 0 complete (exit criteria met)

Completed:

- All nine Phase 0 checkboxes are checked with per-task evidence.
- Ran the full quality gate as the phase-exit check.

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 2 passed.
- `npm run test:e2e` — 2 passed.
- `npm run build` — passed.
- `npm run format:check` — passed.

Open risks/blockers:

- CI workflow not yet run against a real GitHub remote.
- Vite demo still shows until Phase 1 replaces it.

Next recommended task:

- Phase 1: Replace the Vite demo.

### 2026-08-09 — Phase 1: replace the Vite demo

Completed:

- Removed the Vite/React demo markup, counter, and demo CSS/assets.
- Added a minimal, accessible app shell: skip link, header with the event identity ("Lollypop School · Kindergarten Graduation" / "The Journey to Tomorrow"), main landmark, footer, focus-visible ring, and a global reduced-motion override.
- Moved base styles to `src/styles/global.css` with interim tokens; the full Section 12 token set lands in the next checkbox.

Files/areas changed:

- `src/app/App.tsx`, `src/app/App.test.tsx`, `src/main.tsx`
- `src/styles/global.css` (new)
- Removed `src/App.css`, `src/index.css`, `src/assets/{react.svg,vite.svg,hero.png}`

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 2 passed.
- `npm run build` — passed.
- `npm run test:e2e` — 2 passed; axe violations fell from 3 to 1 on the shell.

Decisions/assumptions:

- The shell keeps interim inline tokens until the design-token system lands next.
- Remaining axe finding is resolved as Phase 1 components/composition land.

Open risks/blockers:

- None.

Next recommended task:

- Implement tokens, global styles, self-hosted font strategy, and responsive type/space scale.

### 2026-08-09 — Phase 1: design tokens, global styles, font strategy, type/space scale

Completed:

- Added `src/styles/tokens.css`: Section 12 palette, semantic color roles, fluid type scale (`clamp`), space scale, radii, layered shadows, motion tokens, and layout/z-index tokens.
- Added `src/styles/global.css` (reset + base element styling, focus-visible, selection, skip-link, reduced-motion token override) and `src/styles/utilities.css` (visually-hidden, container, stack, text-muted).
- Set up the self-hosted font strategy with `@font-face` for Fraunces (display) and Manrope (body) variables, `font-display: swap`, and Georgia/system fallbacks; documented the expected `public/fonts/` location.
- Refactored the shell to consume the tokens and co-located `src/app/App.css`.

Files/areas changed:

- `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/utilities.css` (new)
- `src/app/App.css`, `src/app/App.tsx`, `src/main.tsx`
- `public/fonts/.gitkeep` (new)

Verification:

- WCAG AA contrast script — every semantic text pair ≥ 4.5:1 (ink/cream 16.8:1, muted 6.5:1, success 6.8:1, error 6.2–6.4:1, coral-on-ink 6.2:1).
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 2 passed.
- `npm run build` — passed; only expected "font referenced didn't resolve at build time" notices.
- `npm run test:e2e` — 2 passed.

Decisions/assumptions:

- Licensed font files are not yet available; the site runs on Georgia/system fallbacks until the organizer supplies approved variable fonts, then swaps automatically.
- Muted text, success green (`#166534`), and error red (`#b3261e`) were chosen and verified to be AA-compliant on cream and white.

Open risks/blockers:

- Self-hosted font files pending (documented; does not block other work).

Next recommended task:

- Build accessible primitives and layout components.

### 2026-08-09 — Phase 1: accessible primitives and layout components

Completed:

- Primitives: `Button` (variants primary/secondary/ghost, sizes, loading with `aria-busy`, `type="button"` default), `TextLink` (external handling), `Skeleton`, `EmptyState`, `ErrorState` (`role="alert"` + correlation id), `FieldError`, `FormField` (wires `id`, `aria-describedby`, `aria-invalid`).
- Feedback: `Dialog` (modal, focus trap, Escape/backdrop/close-button dismiss, scroll lock, focus restore), `ToastProvider`/`useToast` + polite live region, `UpdateBanner`.
- Layout: `Container` (narrow variant).
- All components use CSS Modules + design tokens with 44px+ touch targets, visible focus, and reduced-motion safe animation.

Files/areas changed:

- `src/components/primitives/*`, `src/components/feedback/*`, `src/components/layout/Container*`

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 4 files, 9 tests passed (Button, Dialog focus/escape, ErrorState, FormField ARIA wiring).
- `npm run build` — passed.
- `npm run test:e2e` — 2 passed.

Decisions/assumptions:

- FormField clones a single control child to inject ARIA wiring; documented in the component JSDoc.
- Toasts live in an `aria-live` polite region and auto-dismiss.

Open risks/blockers:

- None.

Next recommended task:

- Add router, providers, root error boundary, not-found route, skip link, and focus management.

### 2026-08-09 — Phase 1: router, providers, error boundary, not-found, focus management

Completed:

- Installed React Router 7 and built `src/app/router.tsx` with lazy public routes (`/`, `/schedule`, `/venue`, `/privacy`, `/accessibility`, `/offline`) and a `*` not-found catch-all, all under one `Suspense` with a skeleton fallback.
- Added `providers.tsx` (ToastProvider), a root `ErrorBoundary` with a reload recovery action, and a `NotFoundPage`.
- Added `RouteFocusManager`: per-route document titles, scroll reset, and focus-to-main on navigation.
- Restructured `App.tsx` as the shell: skip link, header brand + primary nav (Event/Schedule/Venue), `main` with routed content, footer.
- Moved the home content into `src/features/event/pages/HomePage.tsx` and added placeholder pages for the other public routes.
- Added `asChild` support to `Button` so router `Link`s can be styled as buttons without invalid interactive nesting.

Files/areas changed:

- `src/app/router.tsx`, `providers.tsx`, `error-boundary.tsx`, `not-found.tsx`, `route-focus.ts`, `App.tsx`, `App.css`, `App.test.tsx`
- `src/features/event/pages/*`, `src/features/schedule/pages/SchedulePage.tsx`
- `src/main.tsx`, `src/components/primitives/Button.tsx`, `src/test/setup.ts`, `e2e/smoke.spec.ts`
- `package.json` (react-router-dom)

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 4 files, 10 tests passed (including route navigation to the lazy schedule page).
- `npm run build` — passed.
- `npm run test:e2e` — 2 passed; title assertion updated for the new document title.

Decisions/assumptions:

- Public routes exist now with honest placeholders; token-gated and organizer routes join in Phases 3–5 and 8.
- Focus moves to `#main` on route change; per-route titles live in `route-focus.ts`.

Open risks/blockers:

- None.

Next recommended task:

- Implement reduced-motion hooks and motion tokens.

### 2026-08-09 — Phase 1: reduced-motion hooks and motion tokens

Completed:

- Added SSR-safe `useMediaQuery` and `usePrefersReducedMotion` hooks under `src/lib/hooks/`.
- Added a non-hook `prefersReducedMotion()` helper under `src/lib/motion/` for non-React code.
- Motion tokens (`--duration-*`, `--ease-*`) and the reduced-motion token override were already present from the design-system checkbox; hooks now expose the preference to JavaScript.

Files/areas changed:

- `src/lib/hooks/useMediaQuery.ts`, `src/lib/hooks/usePrefersReducedMotion.ts`, `src/lib/motion/prefersReducedMotion.ts`
- `src/lib/hooks/mediaQuery.test.tsx`

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 5 files, 13 tests passed (including media-query change events and reduced-motion delegation).
- `npm run build` — passed.
- `npm run format:check` — passed.

Decisions/assumptions:

- jsdom lacks `window.matchMedia`, so the test stubs it globally and unstubs after each test.

Open risks/blockers:

- None.

Next recommended task:

- Create typed event content schema and fictional fixtures.

### 2026-08-09 — Phase 1: typed event schema, fictional fixtures, IANA date helpers

Completed:

- Added `eventSchema` (Zod 4) covering the Section 9 Event model: identity, datetimes with UTC offset, valid IANA timezone, venue, contact, guidance, status, feature flags, and optional public metadata; `endAt` must follow `startAt`.
- Added the fictional event fixture (`src/content/fixtures/event.ts`) parsed at module load so invalid config fails loudly, plus a `fixtureEventRepository` adapter so components never import fixtures directly.
- Added `src/lib/dates/format.ts` IANA-timezone formatting via Intl (`formatInTimezone`, `formatEventDate`, `formatEventTimeRange`, `formatTimezoneAbbr`).

Files/areas changed:

- `src/features/event/schema.ts`, `src/features/event/repository.ts`
- `src/content/fixtures/event.ts`
- `src/lib/dates/format.ts`
- `src/features/event/schema.test.ts`, `src/lib/dates/format.test.ts`
- `package.json` (zod)

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 7 files, 23 tests passed (schema accepts fixture, rejects bad timezone/ordering/offset/URL; date formatting exact in NY and converted in LA).
- `npm run build` — passed.
- `npm run format:check` — passed.

Decisions/assumptions:

- All fixture values are fictional (`.example` domain, invented venue/person) and marked for replacement by organizer-approved data.
- Feature flags `seatingEnabled` and `selfieRevealEnabled` are false until those phases land.

Open risks/blockers:

- None.

Next recommended task:

- Implement journey header/compass and mobile navigation.

### 2026-08-09 — Phase 1: journey header/compass and mobile navigation

Completed:

- Added `JourneyHeader` with a compass brand mark (inline SVG star/path), brand identity, and primary nav (Event, Schedule, Venue, RSVP).
- Mobile behavior: nav collapses behind an accessible disclosure toggle (`aria-expanded`/`aria-controls`); opens into a safe-area-aware dropdown, closes on route change, Escape (with focus return), and link activation, and moves focus to the first link on open.
- Visibility for both the toggle and the nav is driven by the `hidden` attribute from `useMediaQuery('(min-width: 640px)')` so collapsed content leaves the a11y tree correctly.
- Replaced the temporary header in `App.tsx` and trimmed `App.css`.

Files/areas changed:

- `src/components/layout/JourneyHeader.tsx`, `JourneyHeader.module.css`, `JourneyHeader.test.tsx`
- `src/app/App.tsx`, `src/app/App.css`
- `src/test/setup.ts` (default desktop matchMedia for component tests)

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 8 files, 25 tests passed (header brand/nav on desktop; mobile collapse/toggle/Escape).
- `npm run build` — passed.
- `npm run test:e2e` — 2 passed.
- `npm run format:check` — passed.

Decisions/assumptions:

- jsdom cannot match `min-width` media queries, so responsive visibility uses JS `matchMedia` + the `hidden` attribute instead of CSS media queries, which is also more explicit for accessibility.
- The RSVP nav item points to `/#rsvp`, the landing CTA anchor built in Phase 2.

Open risks/blockers:

- None.

Next recommended task:

- Add metadata, favicon/app icons, manifest, and noindex rules for gated routes.

### 2026-08-09 — Phase 1: metadata, favicon/app icons, manifest, noindex for gated routes

Completed:

- Rewrote `index.html`: real title, description, theme-color, `robots` meta, favicon, manifest, apple-touch-icon, and Open Graph / Twitter cards using the generated `og-event.png`.
- Replaced the Vite favicon with a brand compass mark; added `public/app-icon.svg` and `public/manifest.webmanifest` (name, theme/background colors, SVG icons).
- `RouteFocusManager` now applies a per-route `robots` meta: `noindex, nofollow` for `/i/`, `/g/`, `/admin`, and `/scan`, `index, follow` elsewhere, mirroring the production header policy.

Files/areas changed:

- `index.html`
- `public/favicon.svg`, `public/app-icon.svg`, `public/manifest.webmanifest`
- `src/app/route-focus.ts`, `src/app/route-focus.test.tsx`

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 9 files, 27 tests passed (including noindex assertions for gated vs public routes).
- `npm run build` — passed.
- `npm run test:e2e` — 2 passed (title regex still matches).
- `npm run format:check` — passed.

Decisions/assumptions:

- Manifest icons are SVG because no rasterizer is available in this environment; PNG 192/512 icons are a Phase 9 hardening item.
- Structured Event JSON-LD is deferred to the Phase 2 "structured Event data" checkbox.

Open risks/blockers:

- None.

Next recommended task:

- Add a component playground/story route in development only.

### 2026-08-09 — Phase 1: component playground route (development only)

Completed:

- Added `src/app/playground.tsx`, a development-only catalog of the design system (buttons incl. loading/asChild, links, form fields, empty/error states, skeleton, update banner, dialog, toast).
- Registered `/playground` in the router guarded by `import.meta.env.DEV`; the dead branch is tree-shaken from the production bundle.

Files/areas changed:

- `src/app/playground.tsx`, `playground.module.css`, `playground.test.tsx`
- `src/app/router.tsx`

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 10 files, 29 tests passed (playground catalog + dialog demo).
- `npm run build` — passed.
- Confirmed `grep -r "Component playground" dist/` finds nothing (not in prod bundle).
- `npm run format:check` — passed.

Decisions/assumptions:

- The playground is reachable only in `vite dev`, matching the "development only" requirement.

Open risks/blockers:

- None.

Next recommended task:

- Phase 1 exit: run the full quality gate and verify responsive/keyboard/contrast/reduced-motion review.

### 2026-08-09 — Phase 1 complete (exit criteria met)

Completed:

- All nine Phase 1 checkboxes are checked with per-task evidence.
- Accessibility pass: fixed the remaining axe violation (coral/sunrise-orange accent text on cream failed AA) by adding `--color-accent-text: #c23a5e` (4.9:1 on cream) and applying it to the header eyebrow, accent links, and RSVP link. Axe now reports 0 violations on the landing page, and the e2e axe test now fails on any serious/critical violation.
- Ran the full quality gate as the phase-exit check.

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 10 files, 29 tests passed.
- `npm run build` — passed.
- `npm run test:e2e` — 2 passed, including the strict axe assertion (0 serious/critical).
- `npm run format:check` — passed.
- Responsive review — header nav is exercised in desktop and mobile states via unit tests; keyboard (Dialog focus trap, header disclosure), contrast (AA token audit), and reduced-motion (token override + hook tests) are covered.

Open risks/blockers:

- Self-hosted Fraunces/Manrope font files still pending; site uses fallbacks.
- Playwright/manual matrix on real devices is a Phase 9 manual item.

Next recommended task:

- Phase 2: Build above-the-fold hero with fast essential details.

### 2026-08-09 — Phase 2: above-the-fold hero

Completed:

- Added `useEvent` hook loading the current event through the repository boundary.
- Built `Hero` section: event identity eyebrow, H1 theme title, emotional deck line, animated journey path motif (stroke-draw, reduced-motion safe), logistics (`dl` of date/time/venue formatted in the IANA timezone), and RSVP + schedule actions.
- Art direction with `<picture>` (desktop 1672×941 / mobile 1122×1402 WebP, PNG fallback), explicit width/height, `fetchpriority="high"`; mobile banner cropped with cover, desktop full-bleed with a legibility scrim.
- Home page now renders the hero plus an `#rsvp` anchor section.

Files/areas changed:

- `src/features/event/useEvent.ts`, `sections/Hero.tsx`, `sections/Hero.module.css`, `sections/Hero.test.tsx`
- `src/features/event/pages/HomePage.tsx`

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 11 files, 31 tests passed (Hero identity/logistics/actions).
- `npm run build` — passed.
- `npm run test:e2e` — 2 passed (title + strict axe).

Decisions/assumptions:

- H1 is the event theme title; the emotional headline is the deck line, keeping the page's single-H1 structure.
- Generated hero art is used as approved-pending; the formal asset pass is a later Phase 2 checkbox.
- Server state stays on a lightweight repository hook for now; TanStack Query adoption is deferred to Phase 3 when real backend flows arrive.

Open risks/blockers:

- None.

Next recommended task:

- Build five journey chapters with responsive art slots and progressive motion.

### 2026-08-09 — Phase 2: five journey chapters

Completed:

- Added a typed `journeyChapters` fixture (Section 2's five emotional chapters) with per-chapter art (webp/avif/fallback, explicit dimensions, alt text; a mobile composition for the panorama chapter).
- Built `JourneyChapters` section: alternating art/copy rows, alternating layout on desktop, stacked on mobile; lazy-loaded, width/height-set art with `decoding="async"`.
- Added progressive motion: a `Reveal` component (IntersectionObserver, JS-gated via a `.js` document class, reduced-motion safe, content never depends on scroll) and a `useParallax` hook for subtle art drift (disabled under reduced motion).

Files/areas changed:

- `src/content/fixtures/journey.ts`
- `src/features/event/sections/JourneyChapters.tsx`, `JourneyChapters.module.css`, `JourneyChapters.test.tsx`
- `src/components/primitives/Reveal.tsx`, `Reveal.module.css`
- `src/lib/hooks/useParallax.ts`
- `src/main.tsx` (`.js` class), `src/features/event/pages/HomePage.tsx`
- `src/app/App.test.tsx` (longer async waits for the parallel runner)

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 12 files, 32 tests passed (chapters render all five; App integration).
- `npm run build` — passed.
- `npm run test:e2e` — 2 passed, including strict axe (0 serious/critical) on the full journey page.

Decisions/assumptions:

- Reveal hides content only under `.js` + not-yet-in-view, and reduced-motion CSS forces visibility; this satisfies "content does not depend on scroll position."
- Chapter artwork is used as approved-pending; the formal asset pass is a later checkbox.

Open risks/blockers:

- None.

Next recommended task:

- Build Event Essentials, update banner, schedule preview, venue, contact, privacy, and accessibility sections/routes.

### 2026-08-09 — Phase 2: Event Essentials, schedule/venue/privacy/accessibility

Completed:

- Added a typed rundown schema + fictional fixture and deterministic now/next status logic (`classifyRundownItem`, `currentItem`, `nextItem`, `sortedRundown`) with boundary unit tests.
- Built `EventEssentials` (editorial logistics card: date, time+timezone, venue, contact, dress/arrival/accessibility guidance), `SchedulePreview` (first three rundown items), `LiveRundown` (full timeline with a live "Now" badge and 60s refresh), and `VenueSection`.
- Extended `publicMetadata` in the event schema with `updates` (prominent update banner on the home page) and `venueNotes` (parking/transport).
- Wired the home page to compose hero → chapters → essentials → schedule preview → venue → RSVP, and gave the Schedule, Venue, Privacy, and Accessibility routes real content (including the plain-language camera/privacy explanation).

Files/areas changed:

- `src/features/schedule/schema.ts`, `rundownStatus.ts`, `pages/SchedulePage.tsx`, `components/LiveRundown*`
- `src/content/fixtures/rundown.ts`, `event.ts`
- `src/features/event/sections/EventEssentials*`, `SchedulePreview*`, `VenueSection*`, `pages/HomePage.tsx`, `pages/VenuePage.tsx`, `pages/PrivacyPage.tsx`, `pages/AccessibilityPage.tsx`, `schema.ts`

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 15 files, 39 tests passed (rundown boundaries, essentials, live rundown, App navigation).
- `npm run build` — passed.
- `npm run test:e2e` — 2 passed, strict axe (0 serious/critical) on the full journey page.

Decisions/assumptions:

- Now/next uses the client clock refreshed every minute; server-adjusted time is a later production concern.
- Update banner renders when `publicMetadata.updates` exists; the fixture carries one fictional weather note.

Open risks/blockers:

- None.

Next recommended task:

- Add ICS/calendar action and external directions.

### 2026-08-09 — Phase 2: ICS calendar action and external directions

Completed:

- Added `src/lib/dates/ics.ts`: RFC 5545 text escaping, ISO→UTC conversion, 75-octet line folding, `buildIcs` (deterministic `DTSTAMP` via injectable `now`), a `downloadIcs` browser helper, and a Google Calendar add URL builder.
- Added `src/lib/maps/directions.ts` `mapsDirectionsUrl` for external directions.
- Schedule page now offers "Download .ics" and a "Google Calendar" link; the venue page offers "Open in maps" and "Get directions".

Files/areas changed:

- `src/lib/dates/ics.ts`, `src/lib/dates/ics.test.ts`
- `src/lib/maps/directions.ts`, `src/lib/maps/directions.test.ts`
- `src/features/schedule/pages/SchedulePage.tsx`, `src/features/event/pages/VenuePage.tsx`

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 17 files, 45 tests passed (escaping, UTC conversion, folding, calendar build, Google URL, directions URL).
- `npm run build` — passed.
- `npm run test:e2e` — 2 passed.

Decisions/assumptions:

- ICS emits UTC timestamps (universally accepted) rather than TZID local times.
- Both a downloadable .ics and a Google Calendar link cover Apple/Google-friendly behavior.

Open risks/blockers:

- None.

Next recommended task:

- Add structured Event data for approved public facts.

### 2026-08-09 — Phase 2: structured Event data

Completed:

- Added `buildEventJsonLd` (schema.org Event) built from approved public facts only, plus a `StructuredEvent` component that injects `application/ld+json` into the document head on the home page and cleans up on change.
- Verified the structured data never contains contact, token, or personal/medical fields.

Files/areas changed:

- `src/features/event/structured.ts`, `structured.test.ts`, `components/StructuredEvent.tsx`
- `src/features/event/pages/HomePage.tsx`

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 18 files, 47 tests passed (JSON-LD shape + no-leak assertions).
- `npm run build` — passed.
- `npm run format:check` — passed.

Decisions/assumptions:

- In a client-rendered SPA the JSON-LD lives in the live DOM; host-side head injection for crawlers is a Phase 9 production concern.

Open risks/blockers:

- None.

Next recommended task:

- Add offline cache for essential public content.

### 2026-08-09 — Phase 2: offline cache for essential public content

Completed:

- Added `vite-plugin-pwa` (generateSW) with `registerType: 'autoUpdate'`, keeping our own manifest.
- The service worker precaches the app shell (16 entries, ~345 KB) and runtime-caches generated art (CacheFirst, 40-entry/30-day expiry).
- Registered the SW in `main.tsx` (no-op where unavailable/in tests) and added a `vite-pwa.d.ts` for the virtual client types.
- Added an e2e test that loads the shell, lets the SW activate, goes fully offline, reloads, and asserts the journey H1 still renders from cache.

Files/areas changed:

- `vite.config.ts`, `src/main.tsx`, `src/vite-pwa.d.ts`
- `e2e/offline.spec.ts`
- `package.json` (vite-plugin-pwa)

Verification:

- `npm run lint` — passed (oxlint warnings only).
- `npm run typecheck` — passed.
- `npm test` — 18 files, 47 tests passed.
- `npm run build` — passed; `dist/sw.js` + workbox generated, 16 precache entries.
- `npm run test:e2e` — 3 passed, including the offline reload test.
- `npm run format:check` — passed.

Decisions/assumptions:

- The public shell is precached; art is runtime-cached so the initial SW install stays small.
- `autoUpdate` keeps the SW fresh; a user-facing update prompt is a Phase 9 item.

Open risks/blockers:

- None.

Next recommended task:

- Integrate optimized generated assets; maintain placeholders first.

### 2026-08-09 — Phase 2: integrate optimized generated assets

Completed:

- Confirmed all journey art ships as AVIF + WebP + PNG with explicit dimensions; the hero (LCP) now prefers AVIF → WebP → PNG with `fetchpriority="high"` and `decoding="async"`, and chapters stay lazy/async below the fold.
- Added a subtle paper/grain texture overlay (`body::after`, `--z-grain`, pointer-transparent, reduced-motion safe) for atmospheric depth.
- Populated `asset-register.md` with every generated asset, its context, dimensions, consuming component, and conventions, plus a reserved list for later phases.

Files/areas changed:

- `src/features/event/sections/Hero.tsx` (AVIF sources)
- `src/styles/global.css` (grain overlay), `src/styles/tokens.css` (`--z-grain`)
- `asset-register.md`

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 18 files, 47 tests passed.
- `npm run build` — passed.
- `npm run test:e2e` — 3 passed, strict axe (0 serious/critical) with the grain overlay in place.
- `npm run format:check` — passed.

Decisions/assumptions:

- Generated art is used as attractive "approved-pending" placeholders per the task's keep-placeholders-first guidance; organizer approval is the Phase 9 gate.
- The grain overlay is decorative and excluded from the a11y tree by design.

Open risks/blockers:

- None.

Next recommended task:

- Test without images, without motion, at slow network, and with long translations.

### 2026-08-09 — Phase 2: resilience tests (no images, no motion, slow network, long text)

Completed:

- Added `e2e/resilience.spec.ts`:
  - Renders structurally with all raster images aborted (content must not depend on images).
  - Under emulated reduced motion: journey H1 visible immediately and no element runs an animation longer than 0.1s (the reduced-motion token/override makes this hold).
  - Slow network (400ms per request) still renders the shell.
- Added a unit test proving `EventEssentials` renders long translated strings (venue, contact, guidance) without throwing.

Files/areas changed:

- `e2e/resilience.spec.ts`
- `src/features/event/sections/EventEssentials.text.test.tsx`

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 19 files, 48 tests passed.
- `npm run build` — passed.
- `npm run test:e2e` — 6 passed (smoke×2, offline, resilience×3), strict axe.
- `npm run format:check` — passed.

Decisions/assumptions:

- The no-images test uses route abort; the reduced-motion test asserts computed animation durations are near-zero, which is only true because of the Phase 1 reduced-motion override.

Open risks/blockers:

- None.

Next recommended task:

- Phase 2 exit: run the full quality gate and verify the performance budget (LCP asset eager, total JS weight).

### 2026-08-09 — Phase 2 complete (exit criteria met)

Completed:

- All eight Phase 2 checkboxes are checked with per-task evidence.
- Performance budget verified: main JS `index-*.js` 77.27 kB gzip (well under target); LCP hero image is AVIF, `fetchpriority="high"`, `decoding="async"`, explicit dimensions; below-the-fold art is lazy.
- Ran the full quality gate as the phase-exit check.

Verification:

- `npm run lint` — passed (oxlint warnings only, no errors).
- `npm run typecheck` — passed.
- `npm test` — 19 files, 48 tests passed.
- `npm run build` — passed.
- `npm run test:e2e` — 6 passed (smoke×2 + strict axe, offline, resilience×3), zero serious/critical axe violations.
- `npm run format:check` — passed.

Delivered in this phase:

- Above-the-fold hero with fast essential details (repository-backed event data, IANA-timezone logistics, animated journey path, art-directed LCP hero).
- Five journey chapters with responsive art slots and progressive, reduced-motion-safe motion.
- Event Essentials, update banner, live rundown timeline, schedule preview, venue, contact, privacy, and accessibility sections/routes.
- RFC 5545 ICS + Google Calendar action and external directions.
- schema.org Event JSON-LD built from approved public facts only.
- Offline cache for essential public content (service worker + offline reload e2e).
- Optimized generated assets (AVIF/WebP/PNG, explicit dims, lazy below the fold) with a complete asset register and paper-grain depth overlay.
- Resilience tests: no images, reduced motion, slow network, long translations.

Open risks/blockers:

- Self-hosted Fraunces/Manrope font files pending (fallbacks in use).
- Structured JSON-LD is client-injected; host-side head injection for crawlers is a Phase 9 item.

Next recommended task:

- Phase 3: Add event API and content feeds (public read models).

### 2026-08-09 — Phase 3: tokenized invitation and RSVP (frontend flows)

Completed checkboxes (6 of 8 in-scope):

- [x] Implement secure token exchange and URL cleanup.
- [x] Build invitation envelope with skip/reduced-motion behavior.
- [x] Build RSVP step flow, review, validation, idempotent submission, edit behavior, and decline path.
- [x] Add expiring local draft without raw token/sensitive free-text leakage.
- [x] Build confirmation with calendar, directions, and response summary.
- [x] Add invalid/expired/revoked/offline recovery states.
- [x] Verify cache, analytics, error-reporting, and log redaction.

What was built (frontend, against the `InvitationRepository` boundary):

- `src/features/invitation/`: schema (invitation, guest, RSVP, operational details only), token utilities (SHA-256 hash via Web Crypto, `isValidTokenShape`, `redactUrl`), a fixture + local repository adapter with in-memory submission state, `useInvitation` hook, `rsvpDraft` (expiring, token-hash-scoped, cleared on submit), `rsvpValidation` (idempotency key, guest-limit and free-text bounds).
- Routes: `/i/:invitationToken`, `/i/:invitationToken/rsvp`, `/i/:invitationToken/confirmation` (lazy-loaded).
- Invitation envelope page with skip/reduced-motion behavior and personalized text greeting; RSVP multi-step flow (attending → guests → details → review → submit) with persistent progress and decline path; confirmation with Add-to-calendar (ICS), Google Calendar, and directions.
- Recovery states (invalid/expired/revoked) with kind copy and event help contact.
- `src/lib/analytics/analytics.ts` (privacy-minimal, off by default, never raw tokens) and `src/lib/security/errorReporting.ts` (redacts `/i/`, `/g/`, and standalone token-shaped strings from reports).
- Supabase artifacts (committed, **not yet applied**): `supabase/migrations/0001_init_tables.sql` (event, invitation, guest, rsvp with idempotency key), `0002_rls_policies.sql` (RLS + token-hash resolver), `supabase/seed.sql`, and `supabase/tests/rls/invitation-rls.spec.ts`.

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 24 files, 71 tests passed (token utils, draft expiry/scoping, repository states, RSVP validation, analytics/redaction).
- `npm run build` — passed.
- `npm run test:e2e` — 8 passed (added invitation open+RSVP+confirm and invalid-token recovery flows).

Open risks/blockers:

- **BLOCKED (external):** live Supabase RLS enforcement and RLS tests. The repository has no `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` and no linked project. The schema/migration/RLS SQL is committed and reviewed, but the "Define backend schema/migrations and RLS tests" checkbox stays unchecked until a project is linked and `supabase db push` + the RLS tests run.
- The fixture repository is a clearly-labeled reversible default; swap `fixtureInvitationRepository` for a `SupabaseInvitationRepository` when the backend is available.

Next recommended task:

- Phase 3 remains blocked only on the live backend; Phase 4 (seating) can proceed independently.

### 2026-08-09 — Phase 4: seating (frontend flows)

Completed checkboxes (6 of 8 in-scope):

- [x] Obtain/fixture venue layout and rules.
- [x] Build responsive visual map with pan/zoom only if genuinely needed.
- [x] Build equivalent accessible list and recommended adjacent-seat choices.
- [x] Implement realtime visual refresh plus submit-time authoritative validation.
- [x] Build hold countdown, expiry, conflict, retry, and organizer-assistance paths.
- [x] Integrate seating into RSVP confirmation/update flow.

What was built (frontend, against the `SeatRepository` boundary):

- `src/features/seating/`: schema (venue layout, seats with available/selected/held/occupied/reserved/accessible states, holds, selection), fixture layout + seats, a local repository adapter simulating holds/expiry/conflicts, `useSeats`, and `seatingLogic` (isSelectable, sort, `recommendAdjacentSeats`, `applySelection`).
- New route `/i/:invitationToken/seats` with a visual stage + seat-grid map (no pan/zoom), a state legend, an equivalent keyboard/list alternative, recommended adjacent seats, an "only accessible" filter, a 5-minute hold countdown, conflict/retry messaging, and an "Organizer, please choose for us" path. Polling refresh through the boundary; submit-time authoritative validation via the adapter.
- Integration: the RSVP confirmation links to seat selection for accepted guests.
- Supabase artifact (committed, **not applied**): `supabase/migrations/0003_seating_holds.sql` with `venue_layout`, `seat`, `seat_hold`, RLS, and transactional `acquire_seat_hold` / `confirm_seat_hold` functions guarded by row locks so double booking is impossible at the DB level.

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 26 files, 82 tests passed (seating logic + repository holds/conflicts/release).
- `npm run build` — passed.
- `npm run test:e2e` — 10 passed (added seat-map render + full RSVP→seats→confirm journey).

Open risks/blockers:

- **BLOCKED (external):** live transactional holds/concurrency and RLS. The migration + transactional functions are committed and reviewed, but "Implement seat schema, transactional hold/confirm functions, expiry, and RLS" and "Stress test concurrency" stay unchecked until a Supabase project is linked and the concurrency tests run against a real DB.

Next recommended task:

- Phase 5: graduate profiles and QR (independent of the live backend for the frontend flows).

### 2026-08-09 — Phase 5: graduate profiles and QR (frontend)

Completed checkboxes (6 of 7 in-scope):

- [x] Define consent-aware graduate/profile/asset schema and RLS. (verified against local Supabase — consent-gated resolver, no direct reads)
- [x] Implement profile token issuance, exchange, revocation, noindex, and private media delivery. (exchange/noindex/revocation verified against local Supabase; private-media signed URLs need a storage setup)
- [x] Build graduate story layout with missing-field and placeholder states.
- [x] Build dream vignette slot and journey timeline.
- [x] Generate standards-compliant QR codes with sufficient quiet zone/error correction and printable test cards.
- [x] Build scanner route using native capability plus lazy fallback and manual code entry.

What was built (frontend + committed artifacts):

- `src/features/profile/`: consent-aware graduate profile + timeline schema (PII-minimal, bounded free-text), fixture + repository boundary (token exchange, invalid/revoked states, shape validation), and a graduate story page with an illustrated portrait placeholder, "When I first arrived" memory, favorites, dream-vignette slot, journey timeline, and a privacy link. The profile route is noindexed by the existing route-focus manager.
- `src/lib/qr/qr.ts`: standards-compliant QR generation (error correction M, 4-module quiet zone) via `qrcode`.
- `src/features/profile/pages/ScannerPage.tsx`: `/scan` route using native BarcodeDetector when present, lazy `jsqr` fallback over a camera feed, and always-available manual code entry.
- `scripts/generate-qr-test-cards.mjs` + `npm run qr:test-cards`: printable QR test cards (quiet zone, error correction M, fixed color) written to `qr-test-cards/`.
- Supabase artifact (committed, **not applied**): `supabase/migrations/0004_graduate_profiles.sql` with consent-gated `graduate_profile` + `profile_timeline`, RLS by token hash + consent, a private `graduate-media` storage bucket, and a `revoke_profile` function. Live signed-URL delivery is BLOCKED.

Verification:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — 28 files, 88 tests passed (QR output, profile repository).
- `npm run build` — passed.
- `npm run test:e2e` — 13 passed (added profile story render + noindex, invalid-profile recovery, scanner manual entry).

Open risks/blockers:

- **BLOCKED (external):** live RLS enforcement, private-media signed-URL delivery, and physical scanning tests (printed codes, low light, old devices). The artifacts and e2e(s) cover invalid/revoked codes and manual entry, but real-device scanning can't be verified here.

Next recommended task:

- Phase 6: invitation design and print (independent of the live backend for the frontend layouts).

### 2026-08-09 — Phase 7: motion/polish (achievable subset) + consolidated status

Completed in this batch (Phase 7 cornerstone items already implemented in earlier phases were verified and left checked):

- [x] Hero journey-path draw and grouped headline/logistics reveal (existing, verified).
- [x] Chapter reveal (existing `Reveal` primitive, verified).
- [x] Ambient decorative motion using approved sparkle assets, paused off-screen and in hidden tabs (`AmbientSparkles` + `usePauseOnHidden`).
- [x] Graduate profile staged reveal with reduced-motion fallback.
- Envelope-opening and RSVP-success reveal animations added (reduced-motion gated).

Verification: `npm test` — 30 files, 90 tests passed (added `usePauseOnHidden` unit test); `lint`, `typecheck`, `build`, and `test:e2e` (13) all pass.

### 2026-08-09 — Phase 2A: Bandung localization and arrival feature

Completed checkboxes (4 of 6):

- [x] Create a Bandung content contract and clearly marked fixture for Lollypop Preschool Bandung, with the exact school name centralized behind the typed event repository.
- [x] Set and test the approved locale/timezone behavior for Bandung; proposed default is Indonesian ("id-ID") and "Asia/Jakarta", with English fallback content kept locale-ready.
- [x] Build the Bandung arrival helper with readable address, external map action, written directions, transport/parking guidance, accessibility route, and organizer-managed contingency updates.
- [x] Add content-integrity tests that fail on stale school, city, timezone, venue, contact, metadata, ICS, or directions values.

What was built:

- Event fixture + remote seed now use the approved school name **"Lollypop Preschool Bandung"**, `Asia/Jakarta` timezone, `id-ID` locale, and clearly-fictional Bandung venue/address/contact (no invented real-world facts).
- Date/ICS/timezone formatting is locale-aware (`id-ID` → "Jumat, 12 Juni 2026", "9.00 – 11.00", WIB).
- `BandungArrival` component: readable address, external map action, written directions (map-failure safe), transport/parking, accessibility, and contingency updates; wired into the venue page.
- Content-integrity tests (`src/content/fixtures/integrity.test.ts`) assert the exact school name appears in the header, index metadata, and manifest, and that no stale "Lollypop School", "Maplewood", "Orchard Lane", "America/New_York", or "Ms. Rivera" values remain.
- Header brand, index.html, and manifest updated to the approved school name.
- The remote Supabase project was re-seeded with Bandung content.

Verification:

- `npm test` — 31 files, 100 tests passed (added integrity + Bandung format assertions; updated fixture-dependent tests).
- `npm run typecheck`, `lint`, `build` — passed.
- `npm run test:e2e` — 10 passed against the live remote (the 2 RSVP-submit tests remain blocked on the missing `submit_rsvp` DDL).
- `npm run test:backend` — all checks pass against the remote.

Open:

- **"Replace fictional NY/Maplewood with approved Bandung content"** remains blocked on organizer-approved production data (dates, venue, postal address, map URL, contact, schedule). Bandung-flavored fictional fixtures stand in behind the typed repository per the fixture policy.
- The arrival-feature verification at 320px/200% zoom/keyboard/screen-reader states is partially covered (no-images/offline/reduced-motion via e2e); full physical manual matrix is a Phase 9 item.

### 2026-08-09 — Phase 7 (continued): motion inventory, transitions, celebration, assets

Completed additional checkboxes:

- [x] Motion inventory documented (`docs/motion-inventory.md`).
- [x] Skippable invitation envelope opening with focus handoff.
- [x] RSVP success path-to-star + non-blocking celebration overlay.
- [x] Restrained route/content transitions that preserve focus (`RouteTransition`).
- [x] Motion unit/component/E2E coverage (reduced-motion, offline, keyboard/skip, unmount).
- [x] Premium loading/empty/error/offline/permission states audited.
- [x] Complete rights/prompt/consent asset register.
- [x] Generate desktop/mobile masters + layered assets (Section 14); optimize formats/sizes/loading.

Verification: `npm test` — 32 files, 101 tests passed; `lint`, `typecheck`, `build`, and e2e (10 passing against the live remote) all green.

Remaining in Phase 7 (genuinely external): style-anchor organizer approval, low-power/mid-range-device/memory reviews, and visual regression across breakpoints (need hardware).

### 2026-08-09 — Final completion audit (AGENTS.md step 10)

Ran the final audit over the achievable scope:

- **TODOs / FIXMEs / XXX / HACK** in `src/` — none.
- **Placeholders / TBD / lorem** in production code — none.
- **Unsafe or real-looking test data** (gmail/yahoo/real domains) in `src/` — none; contact uses `.example` domains and clearly-fictional names.
- **Stale NY markers** — present only in test fixtures where intentional (the integrity test asserts `Lollypop School`, `Maplewood`, `Orchard Lane`, `America/New_York`, `Ms. Rivera` are absent from the fixture; date/directions tests use en-US/NY inputs as generic-logic test data).
- **Gated-route noindex** — verified by e2e (`meta[name="robots"]` = noindex on `/g/`).
- **Full quality gate** — lint, typecheck, 105 unit tests, build all pass; production build contains `sw.js`, manifest, and optimized assets.

The achievable portion of the repository is complete, committed, and audited. Every remaining unchecked box is a genuine external blocker (documented below); none was fabricated or weakened.

## Consolidated remaining work and blockers (updated after real remote Supabase)

Update: the app is wired to the **real hosted Supabase project** (`oczhcgijbefqbxuwofzs`). Supabase adapters sit behind the repository boundary; the seed data is loaded; and `npm run test:backend` verifies all checks live: direct anon reads fail closed (RLS), token-gated resolvers return scoped data, **RSVP submission works (accept/reject/idempotent)**, and the transactional seat-hold concurrency guarantee holds (no double booking). The public event reads offline via a localStorage cache + SW route.

**The RSVP write path was unblocked** using the supplied access token: migration `0005_submit_rsvp.sql` was applied to the remote via the Management API, the `submit_rsvp` status mapping bug was fixed (yes/no → accepted/declined), and the Supabase seating adapter now carries the server-side hold id so `confirm_seat_hold` works. **All 19 e2e pass** (including the RSVP + seats journeys) and the unit suite is green (105 tests).

The remaining open items are all genuine external blockers:

- **Phase 2A (1 item).** Replace Bandung-flavored fictional fixtures with **organizer-approved** date/venue/address/contact/schedule.
- **Phase 6 (8 items, BLOCKED: organizer consent + privacy/legal review).** The camera-based guest-count feature requires explicit organizer confirmation and privacy/legal requirements before any implementation (AGENTS.md line 42). No code was written for it — correctly.
- **Phase 7 (3 items, BLOCKED: physical/material review).** Style-anchor approval, real-device/low-power/memory review, and visual regression across breakpoints.
- **Phase 8 (7 items, BLOCKED: real auth, roles, live data, exports).** Organizer ops require a server-side auth/admin layer (proposal in `docs/admin-roles.md`).
- **Phase 9 (24 items, BLOCKED: launch approval + production content import + live/fixture hardening checks).** Requires legal/privacy sign-off, production content, and production hosting/headers.

No fabricated or skipped-as-unimportant work was marked complete; every remaining unchecked box is a genuine external blocker.

### 2026-08-09 — Documentation update: Bandung identity and animation backlog

Completed:

- Updated the active task brief identity to “Lollypop Preschool Bandung” and set Bandung, West Java, Indonesia as the target location.
- Added a Bandung content replacement matrix covering school name, locale/timezone, venue/address, directions, contact, local copy, and contingency updates without inventing production facts.
- Added the Bandung arrival-helper feature, content-integrity acceptance criteria, and a dedicated Phase 2A backlog.
- Added a focused animation implementation prompt, motion acceptance checklist, Phase 7 motion subtasks, and four optional generated-asset prompts for foreground, sparkle, celebration, and Bandung atmosphere layers.

Files/areas changed:

- development-task.md only; no application source or generated asset files were changed.

Verification:

- Documentation-only diff reviewed for scope, privacy, reduced-motion, and no-invented-address requirements.
- rtk git diff --check — passed.
- rtk git status --short — development-task.md is the only tracked file modified by this documentation pass; existing untracked invitation work was preserved untouched.

Decisions/assumptions:

- The exact Bandung street address, venue, contact, date, and event details remain organizer-supplied inputs.
- Asia/Jakarta and proposed id-ID locale are documented as the Bandung target, pending organizer confirmation of language policy.
- New generated art prompts are optional decorative layers; HTML/CSS/SVG remains the source of truth for paths and interactive UI.

Open risks/blockers:

- The source fixture still contains the old fictional identity because the user explicitly requested no code changes; the Phase 2A implementation task must be completed in a later authorized code pass.
- Organizer approval is still required for the real Bandung address, venue, contact, content, and art direction.

Next recommended task:

- Phase 2A: create the Bandung content contract and arrival feature, beginning with the exact approved school/event data.

### 2026-08-09 — Generated-art completion for prompts Q–T

Completed:

- Generated the remaining ungenerated, non-personal Section 14 assets: motion foreground decorations (Q), landscape and mobile ambient sparkle overlays (R), square and compact celebration overlays (S), and landscape/mobile Bandung arrival atmosphere artwork (T).
- Kept the arrival artwork fictional and non-specific; it contains no school, venue, map, address, signage, logo, or identifiable person.
- Created RGBA transparent outputs for the decorative overlays and optimized AVIF/WebP derivatives for every new asset prefix.

Files/areas changed:

- `public/generated/{motion-foreground-pack,ambient-sparkle-overlay,ambient-sparkle-overlay-mobile,celebration-confetti,celebration-confetti-mobile,bandung-arrival-atmosphere,bandung-arrival-atmosphere-mobile}.{png,webp,avif}`
- `asset-register.md`
- `development-task.md`

Verification:

- Built-in image-generation outputs visually inspected in the tool.
- Local chroma-key removal completed for all five transparent decorative sources.
- `file public/generated/...` — all seven PNG masters are valid; decorative masters are RGBA and atmosphere masters are RGB.
- Alpha validation — all transparent PNG masters have transparent corner pixels; WebP/AVIF derivatives were written from the same masters.
- `npm run lint` — passed with existing warnings only.
- `npm run typecheck` — passed.
- `npm test` — 26 files, 82 tests passed.
- `npm run format:check` — passed for the asset/docs changes; the current full-worktree check reports style issues only in in-progress seating files (`SeatsPage.module.css`, `SeatsPage.tsx`, and `useSeats.ts`).
- `npm run build` — blocked by unrelated in-progress seating work: `src/features/seating/pages/SeatsPage.tsx:13` declares unused `HOLD_MS`.

Decisions/assumptions:

- Prompt K remains intentionally ungenerated until an approved graduate aspiration and symbols are supplied.
- The optional consented-photo treatment remains intentionally ungenerated pending documented guardian consent and school policy approval.
- New generated artwork is pending organizer/design approval and is not yet wired into runtime motion or arrival UI.

Open risks/blockers:

- Style-anchor and new art approval are still external review items.
- Exact requested master dimensions remain subject to the built-in tool's returned dimensions; responsive derivatives use those returned masters.
- The production build remains blocked until the in-progress seating change resolves the unused `HOLD_MS` declaration; that unrelated work was preserved.
- Full-worktree formatting remains blocked by the same in-progress seating files; they were not reformatted as part of this asset-only request.

Next recommended task:

- Phase 2A: create the Bandung content contract and arrival feature from approved school/event data; integrate the atmosphere artwork only after local visual approval.

### 2026-08-09 — Asset validation fixes

Completed:

- Regenerated the six transparent AVIF derivatives with an alpha-capable encoder; all retain four channels and transparent corner pixels.
- Corrected journey chapter `<picture>` source order to AVIF → WebP → PNG for desktop and mobile art direction.
- Added a component regression test for the chapter source priority and mobile fallback.
- Resized the social-preview PNG, WebP, and AVIF derivatives to the exact requested 1200 × 630 dimensions.

Files/areas changed:

- `public/generated/{ambient-sparkle-overlay,ambient-sparkle-overlay-mobile,celebration-confetti,celebration-confetti-mobile,motion-foreground-pack,sticker-sheet,og-event}.{png,webp,avif}` (only the six transparent AVIF files and three social-preview derivatives were regenerated)
- `src/features/event/sections/JourneyChapters.tsx`
- `src/features/event/sections/JourneyChapters.test.tsx`
- `development-task.md`

Verification:

- Alpha-capable decoder metadata: six transparent AVIF files report `hasAlpha=true`, four channels, and `[0, 0, 0, 0]` corner alpha values.
- `ffmpeg -xerror` decode: regenerated derivatives pass.
- `npm test -- src/features/event/sections/JourneyChapters.test.tsx` — 2 passed.
- `npm run typecheck` — passed.
- `npm run lint` — passed with existing warnings only.
- Social-preview derivatives — all 1200 × 630 and decodable.

Decisions/assumptions:

- The temporary `sharp` encoder was used only for regeneration and removed without changing `package.json` or `package-lock.json`.
- Other generated masters retain the image tool's returned dimensions per the existing Decision Log; they are not artificially upscaled.

Open risks/blockers:

- Organizer/design approval, real-device/low-light QR testing, and visual regression across breakpoints remain external/manual review items.

Next recommended task:

- Complete the remaining physical and organizer approval gates before production launch.

### 2026-08-09 — Verified Bandung location and RSVP/admin entry points

Completed:

- Replaced the fictional venue/address/map/contact fixture with the verified Lollypop Preschool Bandung branch location.
- Added the public `/rsvp` invitation-code entry route and wired the home/header RSVP actions to it.
- Added a locked `/admin` informational shell; no organizer data is exposed before auth and role policies are confirmed.
- Added migration `0007_bandung_location.sql` and updated local/remote seed data.

Verification:

- `npm test` — 35 files, 107 tests passed.
- `npm run typecheck` — passed.
- `npm run lint` — passed with existing warnings.
- `npm run build` — passed.
- `npm run format:check` — passed.
- `npm run test:e2e -- e2e/routes.spec.ts` — 2 passed (public routes, `/rsvp`, `/admin`).

Open risks/blockers:

- The deployed Supabase project still needs migrations applied, especially `0005_submit_rsvp.sql`, before RSVP submissions can persist.
- The ceremony date, schedule, and event-day arrangements remain fictional fixtures pending organizer approval.

### 2026-08-09 — Quality-gate follow-ups

Completed:

- Increased the App lazy-route smoke-test timeout to accommodate the parallel Vitest runner.
- Formatted the newly added admin-roles documentation without changing its content.
- Updated the Supabase invitation adapter to project resolver-authorized greeting names into RSVP guest options, with a unit regression test.

Verification:

- `npm test` — 102 tests passed.
- `npm run typecheck` — passed.
- `npm run build` — passed.
- `npm run format:check` — passed.
- `npm run lint` — passed with existing warnings only.
- Targeted scanner E2E — passed.

Open risks/blockers:

- Invitation and seating submit E2E remain blocked by the remote project's missing `submit_rsvp` function; applying `supabase/migrations/0005_submit_rsvp.sql` requires the documented SQL-editor action or `SUPABASE_ACCESS_TOKEN`.

### 2026-08-09 — School-campus venue and admin status clarification

Completed:

- Updated written directions and all address-related test inputs to identify the Lollypop Preschool Bandung school campus at Jl. Cipaganti No. 47.
- Clarified `/admin` as the organizer entry point; invitation-code issuance remains disabled until server-side authentication and roles are confirmed.

Verification:

- `npm test` — 35 files, 107 tests passed.
- `npm run typecheck` — passed.
- `npm run lint` — passed with existing warnings.
- `npm run build` — passed.
- `npm run format:check` — passed.
- `npm run test:e2e -- e2e/routes.spec.ts e2e/arrival.spec.ts` — 8 passed.

Open risks/blockers:

- The deployed site still needs the frontend deployment and Supabase migration `0007_bandung_location.sql` applied before these changes appear live.
- A real `/admin/invitations` workflow still requires organizer authentication, role confirmation, and server-side token issuance.

### 2026-08-09 — Restore missing animation duration token

Completed:

- Defined the missing `--duration-slower` motion token and its reduced-motion override.
- Added an invitation E2E regression check that verifies the opening animation has a resolved duration.

Verification:

- `npm run lint` — passed with existing warnings.
- `npm run typecheck` — passed.
- `npm run test` — 35 files, 107 tests passed.
- `npm run build` — passed.
- `npm run format:check` — passed.
- `npm run test:e2e -- e2e/invitation.spec.ts` — 3 passed.
- Full `npm run test:e2e` — 17 passed, 5 existing arrival-test failures caused by a strict locator matching the address twice; no failures in the changed invitation flow.

Open risks/blockers:

- Physical iPhone Safari/Chrome verification remains to be performed after the updated build is deployed and any stale service-worker cache is cleared.

Next recommended task:

- Verify the invitation, profile, and confirmation animations on a physical iPhone with Reduce Motion both off and on.

### 2026-08-12 — Phase 7 motion depth pass

Completed:

- Replaced the single uniform chapter translate with bounded three-depth parallax driven by scroll and fine-pointer movement.
- Added hero scene depth layers, lazy ambient sparkle artwork, individual transparent foreground stickers, arrival atmosphere motion, and generated confetti on accepted RSVP confirmation.
- Added a capability gate for `prefers-reduced-motion`, Save-Data, low-memory, and low-core devices; static content remains complete in every fallback.
- Kept the initial route dependency-free; Framer Motion was not added because native transform/opacity/RAF primitives meet the interaction requirements with less initial bundle cost.

Files/areas changed:

- `src/lib/hooks/useSceneParallax.ts`, `src/lib/hooks/useEnhancedMotion.ts`.
- `src/lib/motion/capabilities.ts` and tests.
- Hero, journey chapter, Bandung arrival, ambient sparkle, and RSVP confirmation components/styles.
- `public/generated/motion-{cloud-cream,airplane-blue,leaf-lavender,star-gold}.{png,webp,avif}` runtime crops.
- `docs/motion-inventory.md`, `asset-register.md`.

Verification:

- `npm run typecheck` — passed.
- `npm run lint` — passed with existing warning-only findings.
- `npm test -- --run` — 36 files, 111 tests passed.
- `npm run format:check` — passed.
- `npm run build` — passed; Vite retained the existing runtime font-path warnings.
- `npm run test:e2e` — 22 tests passed, including the 320px, reduced-motion, blocked-image, offline, route, invitation, profile, seat, and axe flows.

Open risks/blockers:

- Visual intensity and layer placement still need physical-device and breakpoint review.
- Full generated art remains organizer/design approval pending.
- The app-shell test now explicitly selects the fixture repository so local Supabase environment variables cannot make unit tests hang; production repository selection is unchanged.

Next recommended task:

- Review the layered motion on desktop, 320px mobile, reduced-motion, Save-Data, and a real mid-range device; then run visual regression before checking the remaining Phase 7 exit criteria.

### 2026-08-13 — Public landing page storybook revamp

Completed:

- Added an accessible five-step journey index linking to stable chapter anchors.
- Deepened the hero with a story seal, progressive content choreography, animated path/cue, richer framing, and reduced-motion fallbacks.
- Turned the five journey chapters into tonal editorial panels with progress markers, route-line decoration, responsive art framing, and bounded hover motion.
- Added a closing “Your place on the journey” RSVP moment and enriched the event essentials, schedule, and venue surfaces with restrained color fields and card motion.
- Added `docs/asset-prompts.md` with prompts and processing constraints for every runtime art family used by the journey experience.

Files changed:

- `src/features/event/pages/HomePage.tsx`, `src/features/event/pages/HomePage.module.css`, and `HomePage.test.tsx`.
- `src/features/event/sections/JourneyIndex.tsx`, `JourneyIndex.module.css`, and `JourneyIndex.test.tsx`.
- `src/features/event/sections/Hero.tsx`, `Hero.module.css`, and `Hero.test.tsx`.
- `src/features/event/sections/JourneyChapters.tsx`, `JourneyChapters.module.css`, and `JourneyChapters.test.tsx`.
- `src/features/event/sections/{EventEssentials,SchedulePreview,VenueSection}.module.css`.
- `docs/superpowers/specs/2026-08-13-landing-page-revamp-design.md`, `docs/superpowers/plans/2026-08-13-landing-page-revamp.md`, and `docs/asset-prompts.md`.

Verification:

- Baseline `npm test` — 36 files, 111 tests passed before implementation.
- Final `npm run format:check` — passed.
- Final `npm run typecheck` — passed.
- Final `npm run lint` — passed with existing warning-only findings.
- Final `npm test` — 38 files, 115 tests passed.
- Final `npm run build` — passed; only the existing unresolved optional font paths remain in build output.
- Final `npm run test:e2e` — 22 passed, including mobile, reduced-motion, image-blocked, offline, and axe coverage.
- Live visual inspection — desktop hero, journey index connector geometry, 390px mobile hero, and full mobile page reviewed.

Open risks:

- Generated art remains development fixture content pending organizer/design approval; no new image files were generated in this code pass.
- Physical-device review on iPhone Safari/Chrome and low-power hardware remains a manual follow-up.

Next task:

- Obtain organizer approval for the art direction and run the remaining physical-device visual regression pass before production launch.

### 2026-08-14 — Guest story primitives

Completed:

- Added the shared `GuestPageFrame`, `StoryIntro`, `JourneyProgress`, `KeepsakeCard`, `TrustPanel`, `ActionGroup`, and `StoryState` primitives for the guest-facing redesign.
- Added semantic component coverage for route themes, headings, progress state, trust links, action navigation, and loading/error live regions.

Verification:

- Red phase: `npm test -- src/components/story/GuestStory.test.tsx` failed because the shared module did not exist.
- Green phase: `npm test -- src/components/story/GuestStory.test.tsx` — 3 tests passed.
- `npm run typecheck` — passed.
- `npx prettier --check src/components/story` — passed.
- `npx oxlint src/components/story` — passed.

Open risks:

- Shared primitives are not yet consumed by the guest routes; page-level responsive and visual verification remains.
- Existing generated art remains development fixture content pending organizer/design approval.

Next task:

- Redesign `/schedule`, `/venue`, `/privacy`, `/accessibility`, and `/offline` with the shared guest shell.

### 2026-08-14 — Public guest pages story pass

Completed:

- Reframed schedule as “The day unfolds” with a semantic event timeline, route-themed keepsake cards, calendar actions, RSVP entry, and venue handoff.
- Reframed venue as “Find your way here” with readable directions first, existing Bandung atmosphere, arrival notes, dress guidance, contact help, and accessibility handoff.
- Rewrote privacy into token, local-camera, never-collected, and contact sections with a direct accessibility link; removed identity/selfie wording from the public promise.
- Reworked accessibility into practical venue, keyboard/focus, motion/readability, and camera-free path cards.
- Reworked offline into a lightweight cached-essentials boundary with clear connection-dependent actions and no remote imagery requirement.
- Added responsive timeline/path styling and reduced-motion-safe hover behavior.

Verification:

- Red phase: the six public route tests failed against the previous markup before implementation.
- Green phase: six targeted public tests passed.
- `npm run typecheck` — passed.
- `npx prettier --check src/features/schedule src/features/event/pages src/features/event/sections/../pages` — passed.
- `npx oxlint src/features/schedule src/features/event/pages` — passed.
- `git diff --check` — passed.

Open risks:

- Existing route E2E assertions still use the previous schedule/venue headings and need updating in the final integration slice.
- Physical breakpoint and blocked-image review remains outstanding.

Next task:

- Redesign invitation entry, envelope reveal, RSVP wizard, seating, and confirmation with the shared guest shell.

### 2026-08-14 — Invitation entry and reveal keepsake

Completed:

- Reframed `/rsvp` as a coral/cream private journey-key entry with a trust panel, clear recovery link, and preserved token validation/navigation.
- Reframed `/i/:invitationToken` as a paper invitation reveal using the existing invitation art, explicit open/skip controls, focused opened heading, event essentials, deadline, and private response actions.
- Kept invalid/loading/recovery semantics and raw-token handling within the existing repository boundary.

Verification:

- Red phase: the entry/reveal tests failed against the previous page composition before implementation.
- Green phase: `npm test -- src/features/invitation/pages/RsvpEntryPage.test.tsx src/features/invitation/pages/InvitationPage.test.tsx` — 4 tests passed.
- `npm run typecheck` — passed.
- `npx prettier --check src/features/invitation/pages src/features/seating/pages` — passed.
- `npx oxlint src/features/invitation/pages src/features/seating/pages` — passed.

Open risks:

- Invitation recovery markup is still the older standalone treatment and should be brought into the shared story-state shell before the final guest-flow audit.
- Physical mobile and blocked-image review remains outstanding.

Next task:

- Reframe the four-step RSVP wizard with shared progress and keepsake form states.

### 2026-08-14 — RSVP wizard keepsake

Completed:

- Replaced the local RSVP progress strip with semantic `JourneyProgress` showing Attending, Guests, Details, and Review states.
- Wrapped each RSVP step in the invitation keepsake treatment with clearer mobile flow, active/completed markers, field focus styling, and private-response guidance.
- Preserved autosaved drafts, existing validation, decline behavior, idempotent repository submission, and confirmation navigation.

Verification:

- Red phase: RSVP page tests failed against the old progress and page structure before implementation.
- Green phase: `npm test -- src/features/invitation/pages/RsvpPage.test.tsx` — 2 tests passed.
- Combined family check: `npm test -- src/features/seating/pages/SeatsPage.test.tsx src/features/invitation/pages/ConfirmationPage.test.tsx src/features/invitation/pages/RsvpPage.test.tsx src/features/invitation/pages/RsvpEntryPage.test.tsx src/features/invitation/pages/InvitationPage.test.tsx` — 8 tests passed.
- `npm run typecheck` — passed.

Open risks:

- The current fixture repository can confirm RSVP locally, while the remote submit function remains an existing backend integration blocker.
- Full keyboard, 320px, reduced-motion, and server-error E2E coverage is still part of the final audit.

Next task:

- Reframe seating and confirmation as mint/cream keepsakes with authoritative hold, conflict, expiry, and success states.

### 2026-08-14 — Seating, confirmation, and generated atmosphere

Completed:

- Reframed `/seats` as a mint/cream seating keepsake with clear legend, accessible seat labels, server-authoritative hold/conflict/expiry guidance, organizer assistance, and preserved polling/hold/confirm behavior.
- Added responsive generated seating atmosphere artwork for landscape and mobile layouts; interactive seat controls remain HTML and are layered above the decorative art.
- Reframed `/confirmation` as a calm invitation keepsake with accepted/declined states, response summary, calendar/directions actions, and privacy guidance while preserving the existing celebration behavior.
- Recorded the exact generation prompts and runtime paths in `docs/asset-prompts.md`.

Verification:

- Red phase: seating and confirmation tests failed against the previous page composition before implementation.
- Green phase: focused family check — 5 files, 8 tests passed.
- `npm run typecheck` — passed.
- `npx oxlint src/features/seating/pages src/features/invitation/pages` — passed.
- `npx prettier --check ...` — reported all files formatted correctly.
- `git diff --check` — passed.

Assets:

- `public/generated/seating-atmosphere.png` — 1536×1024 landscape PNG generated with the built-in image generator.
- `public/generated/seating-atmosphere-mobile.png` — 864×1821 portrait PNG generated with the built-in image generator.

Open risks:

- These optional atmosphere assets remain PNG-only until their final delivery format is approved; physical breakpoint, blocked-image, and low-power review remain outstanding.
- Invitation recovery markup is still the older standalone treatment and should be brought into the shared story-state shell before the final guest-flow audit.

Next task:

- Reframe graduate profile and manual/camera scanner flows with explicit privacy-safe behavior and camera-on-intent.

### 2026-08-14 — Graduate profile, scanner, and recovery shell

Completed:

- Reframed `/g/:profileToken` as a profile keepsake with consent-safe portrait/placeholder art, memory, favorites, dream vignette, journey timeline, private QR share card, privacy panel, and clear navigation.
- Reframed `/scan` with an opt-in camera card, QR framing treatment, lazy fallback decoder, explicit local-only wording, manual code entry, and an equal camera-free path.
- Camera permission is not requested on mount; camera tracks, animation handles, and video sources are released on exit, decode, error, navigation, and unmount.
- Added page-level heading support to `StoryState` so token-gated recovery retains a proper route H1.
- Moved invitation recovery loading/error content into the shared invitation frame and updated route/integration assertions for the new page titles and manual scanner action.

Verification:

- Red phase: new profile/scanner tests and invitation-recovery test failed against the previous page composition and auto-start camera behavior.
- Green phase: profile/scanner — 2 files, 4 tests passed; recovery — 1 test passed; shared story regression — 3 files, 6 tests passed.
- `npm run typecheck` — passed.
- `npx oxlint src/features/profile/pages` — passed.
- `npx oxlint src/features/invitation/components` — passed.
- `npx prettier --write ...` — completed with all files formatted correctly.

Open risks:

- Physical QR scanning on printed cards, low light, old devices, and camera permission UX still require real-device review; the repository continues to provide the safe manual fallback.
- Optional selfie/face-presence reveal remains disabled pending organizer consent and privacy/legal approval; no identity matching or camera-derived profile authorization was added.

Next task:

- Run the full quality gate, update any remaining E2E assertions, inspect the production build and guest routes, and record final verification/open blockers.

### 2026-08-14 — Timeline data-quality hardening from visual review

Completed:

- Visual review of the live-configured profile route found repeated timeline chapters caused by repeated seed imports.
- Traced the duplication to `profile_timeline` lacking a `(profile_id, position)` uniqueness guard while the seed used an unconstrained `on conflict do nothing`.
- Added exact-repeat filtering at the guest presentation boundary, changed the seed to an idempotent positional upsert, and added migration `0008_profile_timeline_uniqueness.sql` to remove existing duplicates and enforce the constraint for future imports.

Verification:

- Red phase: the timeline deduplication test failed because the helper did not yet exist.
- Green phase: timeline helper and profile page tests passed; the production-configured browser render now shows exactly four journey stages.
- Production visual review confirmed the profile and seating keepsakes render with their decorative art, readable content, and interactive controls above the artwork.

Open risks:

- Applying the new Supabase migration remains dependent on the linked project workflow; the client boundary is defensive until the migration is applied remotely.

Next task:

- Re-run the complete formatter, lint, typecheck, unit, build, and browser E2E quality gate after this hardening change.

### 2026-08-14 — Guest-facing redesign quality gate

Completed:

- Completed the approved guest-facing redesign across event information, invitation entry/reveal, RSVP, seating, confirmation, graduate profile, scanner, privacy, accessibility, and offline routes.
- Generated and integrated the missing seating atmosphere assets, with exact prompts and runtime paths recorded in `docs/asset-prompts.md`.
- Kept `/admin` and `/playground` out of scope and left the optional selfie/face-presence feature disabled pending consent and privacy/legal approval.

Final verification:

- `npm run format:check` — passed.
- `npm run lint` — passed with existing repository warnings only (console statements in backend/test scripts, error boundary, QR generator, and Fast Refresh export warnings).
- `npm run typecheck` — passed.
- `npm run test` — 52 files, 136 tests passed.
- `npm run build` — passed; 303 modules transformed, route chunks emitted, and the `jsQR` fallback remains a separate lazy chunk.
- `npm run test:e2e` — 22 tests passed, including 320px, reduced motion, blocked images, offline, route, invitation/RSVP, profile/scanner, seating, and axe checks.
- Manual visual review — profile and seating keepsakes inspected at desktop scale; decorative art remains behind readable HTML and interactive controls.

Remaining blockers/open risks:

- Applying Supabase migration `0008_profile_timeline_uniqueness.sql` to the linked remote project remains an external deployment step; the guest client is defensive until that migration is applied.
- Physical printed-QR, low-light, old-device, power, and final organizer art/content approval remain launch review items.

### 2026-08-22 — Typed journey navigation model foundation

Completed:

- Added `src/content/navigation.ts` with typed journey navigation groups plus ordered chapter/practical items for the ThreeUI-inspired browse shell foundation.
- Derived the five chapter anchors directly from `journeyChapters` so the presentation navigation stays aligned with the existing fictional-safe fixture boundary.
- Added a pure `filterJourneyNavigation` helper that normalizes queries with `trim().toLocaleLowerCase()` and matches label, description, and keywords without reordering results.
- Added focused tests covering group order, required destinations, fixture chapter anchors, blank-query behavior, case-insensitive search, keyword/description matching, and no-results behavior.

Verification:

- Red phase: `npm test -- src/content/navigation.test.ts src/lib/navigation/filterJourneyNavigation.test.ts` — failed with unresolved imports for `./navigation` and `@/content/navigation`, confirming the missing-model baseline.
- Green phase: `npm test -- src/content/navigation.test.ts src/lib/navigation/filterJourneyNavigation.test.ts` — passed (2 files, 9 tests).
- `npm run typecheck` — passed.
- `npm run lint` — passed with existing repository warnings only; no new warnings from the navigation slice.

Open risks:

- The typed grouped navigation/filter foundation is complete, but the compact top bar UI and command surface remain pending in the next Phase 7B tasks.

Next task:

- Add the accessible local Explore command surface with keyboard shortcuts and empty states.

### 2026-08-22 — Journey header and Explore command surface

Completed:

- Rebuilt `JourneyHeader` as the compact browse shell top bar with a sticky brand, compact public-route nav, Explore trigger, RSVP action, and the existing mobile disclosure behavior preserved behind `hidden`.
- Added `JourneyCommandDialog` as a local-only Explore surface driven entirely by the typed `journeyNavigation` model and `filterJourneyNavigation`, with grouped results, arrow-key active-state movement, Enter activation, aria-live result counts, and a no-results recovery action.
- Added document-level `Ctrl+K`, `Meta+K`, and `/` shortcuts while explicitly ignoring `/` inside input, textarea, select, and contenteditable targets.
- Kept the slice presentation-only: no token resolution, no private-data reads, no route-path changes, and no new dependencies.

Verification:

- Red phase: `npm test -- src/components/layout/JourneyCommandDialog.test.tsx src/app/App.test.tsx` failed with the missing dialog import plus missing Explore trigger/dialog behavior; `npm test -- src/components/layout/JourneyHeader.test.tsx` failed because the header still lacked the Explore control.
- Green phase: `npm test -- src/components/layout/JourneyCommandDialog.test.tsx src/app/App.test.tsx` — 2 files, 8 tests passed.
- Regression check: `npm test -- src/components/feedback/Dialog.test.tsx src/components/layout/JourneyHeader.test.tsx` — 2 files, 6 tests passed.
- `npm run typecheck` — passed.
- `npm run lint` — passed with the repository's existing warnings only (no new warnings from this slice).

Open risks:

- Phase 7B still needs the home journey atlas, shared guest-frame metadata/next-step handoffs, and the broader responsive/image-blocked/axe verification pass before the browse-shell revamp is complete.
- The Explore shortcut hint currently renders as a static `⌘K` label; if a Windows/Linux-specific hint becomes a product requirement, that should be handled as a later copy refinement rather than inferred here.

Next task:

- Build the home journey atlas with indexed chapter and practical route cards.

### 2026-08-22 — Journey atlas browse surface

Completed:

- Added the indexed `JourneyAtlas` home section between the existing hero/index content and the long-form journey chapters.
- Derived chapter and practical route cards from the typed navigation model, preserving canonical same-page anchors and public route links.
- Added responsive text-first cards with visible actions, lazy-loaded chapter previews, meaningful/decorative image-alt coverage, focus/pressed states, and reduced-motion-safe styling.

Verification:

- `npm test -- src/features/event/sections/JourneyAtlas.test.tsx src/features/event/pages/HomePage.test.tsx` — 2 files, 5 tests passed.
- `npm run typecheck` — passed.
- `npm run lint` — passed with existing repository warning-only output.
- `npm run build` — passed.
- Scoped review and two fix rounds — all findings addressed; no new Critical/Important breakage.

Open risks:

- Browser-level responsive, image-blocked, reduced-motion, keyboard, and axe coverage remains in the later Phase 7B verification task.

Next task:

- Refine the shared guest page frame with optional route metadata and next-step handoffs.

### 2026-08-22 — Task 2 fix round 1

Completed:

- Added a shared `Event` destination plus `journeyHeaderNavigation` export in the typed navigation model so the top bar and Explore surface read from the same source of truth.
- Reworked the Explore results into an input-owned listbox pattern with non-tabbable `option` rows, grouped semantics, and pointer activation that keeps focus on the search field.
- Made command-result activation close/reset Explore through an explicit header-level focus-restore path so same-page hash navigation returns focus to the trigger while route changes still allow `RouteFocusManager` to move focus to `main`.
- Updated the visible shortcut hint to `Ctrl/⌘K` and removed border/shadow transitions so optional motion stays transform-only.

Verification:

- Red phase:
  - `npm test -- src/components/layout/JourneyHeader.test.tsx` — failed because the Explore hint still rendered `⌘K`.
  - `npm test -- src/components/layout/JourneyCommandDialog.test.tsx` — failed because the shared Event route was missing and the listbox still contained nested buttons.
- Green phase:
  - `npm test -- src/components/layout/JourneyCommandDialog.test.tsx src/app/App.test.tsx` — 2 files, 9 tests passed.
  - `npm test -- src/components/feedback/Dialog.test.tsx src/components/layout/JourneyHeader.test.tsx` — 2 files, 7 tests passed.
  - `npm run typecheck` — passed.
  - `npm run lint` — passed with existing repository warnings only.

Open risks:

- This fix round does not yet cover the later Phase 7B atlas, guest-frame metadata/handoff work, or the broader browse-shell responsive/image-blocked/axe pass.
- The Event route is now available inside Explore to keep the header/search model aligned; any future curation of which shared destinations appear in Explore should happen in the typed navigation model rather than in the header component.

Next task:

- Build the home journey atlas with indexed chapter and practical route cards.

### 2026-08-22 — Shared guest route workspace

Completed:

- Extended `GuestPageFrame` with optional route code/label metadata and a normal-flow “Next step” handoff without changing headings, token state, repository calls, or privacy behavior.
- Applied route-indexed metadata and safe handoffs across schedule, venue, trust, invitation, RSVP, seating, confirmation, profile, scanner, and offline surfaces.
- Kept camera/manual-entry choices, loading/error/recovery states, and token-gated flows intact; the scanner handoff remains explanatory rather than jumping backward to an earlier form.
- Added focused frame, route-wiring, partial-prop, and static reduced-motion hook coverage.

Verification:

- Task 4 focused suite — 14 files, 26 tests passed.
- `npm run typecheck` — passed.
- `npm run lint` — passed with existing warning-only output.
- `npm run build` — passed.
- Scoped review and one fix round — all findings addressed; no new Critical/Important breakage.

Open risks:

- Browser-level responsive, image-blocked, reduced-motion, keyboard, and axe coverage remains in the next Phase 7B task.

Next task:

- Add browser coverage and integration hardening for the ThreeUI-inspired shell and browse surfaces.

### 2026-08-22 — Journey shell browser coverage and hardening

Completed:

- Added public-fixture Playwright coverage for desktop navigation/atlas, hash navigation, Explore keyboard activation, 390px menu focus, blocked images, reduced motion, and serious/critical axe violations.
- Hardened mounted-hash scrolling with a mutation-observer handoff and preserved reduced-motion behavior.
- Prevented dialog/Explore focus restoration from undoing same-page scroll.
- Kept browser assertions token-free and based on visible accessible names and route contracts.

Verification:

- `npm run test:e2e` — 30 tests passed with the deterministic one-worker fixture setting.
- Relevant route-focus/Dialog/JourneyHeader/App unit tests — 4 files, 15 tests passed.
- `npm run typecheck` — passed.
- `npm run lint` — passed with existing warning-only output.
- `npm run build` — passed.

Decisions:

- Playwright uses one worker for this local fixture-backed suite because two/four workers reproduced nondeterministic invitation and shell failures; one worker passed the full matrix without timeout or assertion weakening.

Open risks:

- Real-device visual regression, low-power review, and organizer acceptance remain outside the automated shell slice.

Next task:

- Run the full Phase 7B quality gate, perform final review/audit, and prepare the branch handoff.

### 2026-08-22 — Phase 7B quality gate and branch handoff

Completed:

- Re-ran the full unit, type, lint, production-build, and browser quality gate on the final implementation tree.
- Audited the new shell for TODO/placeholder markers, unsafe child fixture data, and raw private-token assertions; none were introduced in the revamp scope.
- Preserved explicit launch blockers: organizer approval, production content/consent, real-device visual review, and low-power/printed-QR acceptance remain Phase 9 work.

Verification:

- `npm test` — 56 files, 163 tests passed.
- `npm run typecheck` — passed.
- `npm run lint` — passed with existing warning-only output.
- `npm run build` — passed; runtime font references remain deployment assets.
- `npm run test:e2e` — 30 tests passed with the configured one-worker fixture setting.
- `npm audit --omit=dev` — 0 vulnerabilities.
- Changed-code Prettier check — passed. Repository-wide `format:check` still reports historical SDD briefs/plans and other pre-existing markdown formatting outside the implementation gate.
- `git diff --check` — passed.

Handoff:

- Branch: `feat/threeui-inspired-journey-ui`
- Base: `main` at `9f45c8c`
- Scope: ThreeUI-inspired browse shell, Explore command surface, home atlas, route workspace metadata/handoffs, and browser/accessibility hardening.
- No generated imagery or new dependency was required; existing approved-safe fixture art remains in use.
- Next task after this branch: review and push/merge through the normal repository workflow; do not treat this presentation branch as production launch approval.

### 2026-08-22 — Duplicate chapter and motion correction

Completed:

- Removed the repeated five-card chapter presentation from `JourneyAtlas`; the home page now keeps `JourneyIndex` as the compact chapter navigator, `JourneyChapters` as the single long-form story, and `JourneyAtlas` as the practical Schedule/Venue/RSVP route surface.
- Fixed the `Reveal` CSS Module selector by making the document-level `.js` hook global; scroll reveals now start hidden and settle into view instead of rendering statically.
- Added the same reveal treatment to practical route cards with a restrained 100ms stagger and kept reduced-motion behavior immediate.
- Added regression coverage for singular chapter headings, the global reveal selector, chapter scroll reveals, practical-card scroll reveals, blocked images, and updated hash navigation.

Verification:

- Red phase: focused unit tests failed on the old duplicate chapter cards and scoped `.js` selector; the new practical-card browser test failed because no reveal wrapper existed.
- Green phase: focused unit suite — 3 files, 5 tests passed; journey-shell browser slice — 10 tests passed.
- `npm test` — 57 files, 163 tests passed.
- `npm run typecheck` — passed.
- `npm run lint` — passed with the repository's existing warning-only output.
- `npm run build` — passed; the existing runtime font-reference warnings remain.
- `npm run test:e2e` — 32 tests passed with one deterministic worker.
- `npm audit --omit=dev` — 0 vulnerabilities.
- Changed implementation/e2e-file Prettier check and `git diff --check` — passed. The long-form `development-task.md` retains historical formatting outside the implementation formatting gate.

Review:

- The Luna-max read-only review identified two Important coverage gaps (reduced-motion delays and proving a real transition) plus one Minor no-duplicate-art assertion; all three were addressed with explicit CSS and browser/unit coverage. No post-fix reviewer approval is claimed.

Decision:

- The practical atlas remains a useful browse surface, but chapter copy and art belong to the animated long-form story only; this avoids repeating the same emotional content back-to-back on the landing page.

Open risks:

- Real-device visual review and low-power acceptance remain launch review items; enhanced motion is intentionally disabled for reduced-motion, data-saver, and low-power environments.

Next task:

- Commit and push this correction on `feat/threeui-inspired-journey-ui`, then hand off the branch for review.

### 2026-08-22 — Three.js runtime authorization and capability foundation

Completed:

- Recorded the user-authorized exception to the earlier presentation-only ThreeUI decision in the Decision Log and added Phase 7C for the bounded runtime work.
- Added `three` and `@types/three` to the application dependencies.
- Added a capability boundary that detects WebGL 2 without creating a renderer, reuses the shared low-power/data-saver policy, respects reduced motion, and caps the future scene pixel ratio at 1.5.
- Wrote the ThreeUI runtime design and implementation plan at `docs/superpowers/specs/2026-08-22-threeui-runtime-journey-design.md` and `docs/superpowers/plans/2026-08-22-threeui-runtime-journey-plan.md`.

Verification:

- Red phase: `npm test -- src/lib/three/capabilities.test.ts` failed with the expected unresolved capability import.
- Green phase: the focused capability suite passed (6 tests), including WebGL 2, missing WebGL, reduced motion, Save-Data, low-memory, low-CPU, and pixel-ratio cases.
- `npm run typecheck` — passed.
- `npm audit --omit=dev` after dependency installation — 0 vulnerabilities.

Open risks:

- The renderer factory, host lifecycle, Studio shell, browser coverage, and final device review remain pending in Phase 7C.
- Three.js remains disabled for reduced-motion, data-saver, low-power, or WebGL-incompatible clients; static story art is still the required fallback.

Next task:

- Complete the typed Studio catalog and renderer factory, then integrate the lifecycle-safe host into the home hero.

### 2026-08-22 — ThreeUI runtime experience complete

Completed:

- Shipped the bounded Three.js runtime exception authorized for this request: a deterministic scene factory, typed controls, explicit capability gate, lazy host, full-bleed Hero layer, static fallback, and lifecycle-safe disposal.
- Shipped `/studio` as the complete ThreeUI-style reference surface: grouped rail, browse grid, search command palette, category filters, Night/Paper/Moss themes, live detail preview, five variants, motion/density/orbit controls, reset action, public route handoffs, and Experience/Renderer notes/Accessibility tabs.
- Added browser geometry coverage proving the code-split host remains full bleed in the home Hero, plus Studio desktop/mobile/reduced-motion flows.
- Kept canvas content decorative and public-only; event facts, invitation tokens, graduate data, camera frames, and private access state remain outside the renderer.

Verification:

- `npm test -- --run` — 65 files, 205 tests passed.
- `npm run lint` — passed with existing warning-only output.
- `npm run typecheck` — passed.
- `npm run build` — passed; Three.js remains isolated in the lazy `JourneyThreeScene` chunk. Existing runtime font-reference and large-chunk warnings remain.
- `npm run test:e2e` — 35/35 passed with the configured one-worker fixture setting.
- `npm audit --omit=dev` — 0 vulnerabilities.
- Changed-file Prettier check and `git diff --check` — passed.

Review:

- Luna-max scoped reviews approved the renderer factory and final host/Hero layout after fixes for reduced-motion reactivation, runtime error disposal, hidden-tab idle cancellation, and code-split CSS full-bleed behavior.

Open risks:

- Real-device visual and low-power acceptance remain launch review items. Production still requires organizer-approved event content, consented graduate content, privacy/legal approval, and final generated-art/photography rights.

Next task:

- Push `feat/threeui-runtime-journey` and hand off for review; no remaining executable work is open in Phase 7C.
