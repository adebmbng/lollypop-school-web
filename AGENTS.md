# Repository agent instructions

## Source of truth

Before changing code, read [development-task.md](./development-task.md) completely. It is the product brief, architecture decision record, phased backlog, asset-generation brief, test plan, and definition of done for this repository.

Use that document as the authoritative scope. Do not silently replace its decisions with a different stack, visual direction, data model, or access model. If reality forces a change, record the reason in the document's Decision Log before implementing it.

## Mission

Build a premium kindergarten graduation experience around the theme “The Journey to Tomorrow”: an event profile, digital invitation, RSVP and seat selection, event rundown, and consented graduate profiles accessed by QR code or a privacy-safe selfie interaction.

“Premium” means strong art direction, purposeful motion, excellent typography, fast loading, inclusive interaction, and careful details. It does not mean visual clutter, scroll hijacking, inaccessible effects, or unnecessary dependencies.

## Current baseline

- Vite, React, and TypeScript are scaffolded.
- Package manager: npm.
- Development specification: development-task.md.
- The default Vite demo is temporary and should be replaced during Phase 1.

Common commands:

- npm install
- npm run dev
- npm run lint
- npm run build
- npm run preview

Add test scripts described in development-task.md before feature implementation grows.

## Non-negotiable engineering rules

1. Keep TypeScript strict. Do not use any as an escape hatch without a short explanatory comment.
2. Build mobile-first, then verify tablet and desktop layouts.
3. Make semantic HTML, keyboard access, visible focus, screen-reader labels, and reduced-motion behavior part of each feature—not a cleanup phase.
4. Keep event content and student content in typed data/configuration, not scattered through components.
5. Never invent or commit real child names, birthdays, photos, aspirations, parent details, invitation tokens, or attendance data. Use obvious fictional fixtures.
6. Never commit secrets. Browser code may contain only public/anonymous client configuration.
7. Use server-side authorization and transactional writes for RSVP and seat reservations. The client is not a source of truth.
8. QR URLs must use revocable, high-entropy access tokens. Do not put a child's name or personal data in the QR payload.
9. The selfie experience may perform on-device face presence/count detection only. It must not identify a child, compare biometric embeddings, upload camera frames, or persist a photo. A profile that actually requires privacy must still require a valid access token. Stop and request explicit privacy/legal requirements before implementing facial identity matching.
10. Do not send a child's photo to an image-generation provider unless documented parent/guardian consent and the school's policy explicitly allow it. Prefer generated backgrounds plus consented, unaltered photography.
11. Generated art must contain no text, logo, QR code, or critical UI. Render those in HTML/CSS/SVG so they stay crisp and accessible.
12. Respect prefers-reduced-motion, avoid autoplay audio, pause off-screen animation, and keep the site usable without WebGL or camera permission.
13. Keep the initial route lightweight. Lazy-load camera, QR scanner, seat map, and heavy motion modules.
14. Preserve user changes and unrelated work. Do not use destructive Git commands.

## Work protocol

1. Inspect the worktree and read the master task.
2. Choose the earliest unblocked task in the Execution Plan.
3. State assumptions in the relevant code or Decision Log when product data is missing.
4. Implement one coherent vertical slice at a time.
5. Add or update tests with the slice.
6. Run the smallest relevant checks during development and the full quality gate before handoff.
7. Update only checkboxes that are demonstrably complete.
8. Leave a concise handoff in the Development Log: changes, verification, open risks, and next task.

Do not mark a phase complete when it works only with happy-path mock data. Its acceptance criteria, error states, loading states, empty states, accessibility, responsive behavior, and tests must pass.

## Claude autonomous completion loop

When Claude is asked to implement, continue, finish, or work through the master task, it must enter the loop below. Finishing one checkbox is not the end of the assignment. Do not pause to ask “Should I continue?” between tasks.

1. **Refresh state.** Read Section 18, the latest Development Log entry, the current worktree, and relevant tests. Re-read the feature's requirements and acceptance criteria before touching code.
2. **Select one task.** Choose exactly one earliest unchecked Section 18 checkbox whose prerequisites are satisfied. One checkbox is the default unit of work. If it is too broad, maintain a temporary internal sublist, but do not check the parent until every substep passes.
3. **Define evidence.** Before implementation, identify the observable result, relevant acceptance criteria, and commands/tests that will prove completion.
4. **Implement the vertical slice.** Complete code, types, states, accessibility, responsive behavior, fixtures/configuration, and tests required by that one task. Do not leave deliberate TODOs that belong to the selected checkbox.
5. **Verify.** Run the smallest relevant checks first. Fix failures and repeat until the task-specific checks pass. Then run any broader checks affected by the change.
6. **Handle failed attempts deliberately.** Diagnose the root cause before retrying. After three materially similar failed attempts, change strategy and record the evidence; do not keep repeating the same command or patch.
7. **Record completion honestly.** Only after verification passes, change that checkbox to [x] and append a concise Development Log entry containing the task, files changed, checks and results, decisions, risks, and exact next task.
8. **Close the phase.** When the last checkbox in a phase is complete, run the full Quality Gate and verify the phase exit criteria. Fix regressions before advancing.
9. **Continue immediately.** Return to step 1 and select the next earliest unblocked checkbox. Do not end with a progress summary while executable work remains.
10. **Audit final completion.** After all Section 18 items in scope are checked, audit every requirement in Section 19, run the full Quality Gate, inspect the production build, and search for placeholders, TODOs, unsafe test data, and unchecked executable work. The assignment is complete only when this audit passes.

### Blocked-task behavior

- A blocker is genuine only when completion requires unavailable production content, credentials, consent/legal approval, an external account or service, a user decision that materially changes the result, or an unavailable environment capability.
- Missing routine detail is not a blocker when the master task authorizes a clearly labeled fictional fixture or reversible default.
- When one task is blocked, leave it unchecked, record BLOCKED with the exact missing input and evidence, and continue with later tasks that do not depend on it.
- If every remaining task depends on genuine blockers, run all still-possible checks, update the Development Log, and return one consolidated blocker list with the minimum decisions or inputs needed. Never claim the project is complete.
- Optional P1 work is included when the user asks for all tasks, but consent- or policy-gated behavior must remain disabled behind configuration until approved.

### Persistence and scope boundaries

- Continue for as many task iterations as the execution environment permits. If a context/session boundary forces a stop, leave the repository passing and the Development Log precise enough for the next Claude session to resume at step 1 without replanning.
- The loop authorizes normal, reversible work inside this repository. It does not authorize deployment, purchases, external messages, production data uploads, secret creation, destructive operations, or weakening privacy/security controls.
- Do not change acceptance criteria, delete hard tasks, mark blocked tasks complete, or convert real requirements into mocks merely to terminate the loop.

## Quality gate

Before handing off a completed implementation phase, run:

- npm run lint
- npm run typecheck
- npm run test
- npm run build
- npm run test:e2e for user-flow changes

If a command does not exist yet, adding it is part of Phase 0. Report any check that could not run and why.

## Product-data boundary

Development may proceed with clearly marked fixtures. Production launch may not proceed until the organizer supplies and approves:

- official school/event identity and locale;
- event date, timezone, venue, contact, directions, and schedule;
- invitation households, RSVP limits, and seating rules;
- consented graduate display names, stories, photos, and dream careers;
- privacy notice, retention policy, and media/biometric consent position;
- final generated-art approvals and photography rights.
