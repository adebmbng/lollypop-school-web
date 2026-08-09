# Organizer admin: roles, authentication, and audit — proposal

Groundwork for Phase 8 ("organizer operations, optional P1"). This is a
**proposal for the organizer to confirm**; `/admin` currently exposes only a
locked informational shell. No admin data operations are built or deployed,
and no auth provider is chosen yet.

## Proposed roles

| Role        | Scope                                                                                                                   | Least-privilege notes                                                                                                         |
| ----------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `viewer`    | Read-only dashboards (RSVP counts, seat map, published graduate list)                                                   | No export; no write; no tokens.                                                                                               |
| `organizer` | Manage event/schedule, invitations (issue/revoke), RSVP exceptions, seating exceptions, graduate consent/publish/revoke | Can export non-sensitive operational lists; never sees raw tokens or allergy/accessibility free text beyond operational need. |
| `admin`     | Role management + destructive actions                                                                                   | Two-person confirmation for destructive ops; full audit trail.                                                                |

## Authentication

- Use Supabase Auth (email/password or a social provider chosen by the
  organizer); a personal access token or OAuth callback is the admin boundary.
- The admin area lives behind a `service_role`/`authenticated` policy — the
  browser anon key must never list all invitations, tokens, or students.
- RLS already gates invitation/guest/rsvp/graduate reads by token hash; admin
  reads use an `authenticated` role with explicit `grant` + policies.

## Audit requirements (to confirm with the organizer)

- Log token issuance/revocation (which admin, when, for which household — by
  id, never the raw token).
- Log consent publish/revoke for graduate profiles (immutable audit table).
- Log exports (who exported which scope, when).
- Retention: audit rows kept per the school's retention policy; RSVP
  operational notes kept only as long as required and excluded from exports.

## Proposed admin data surfaces (privacy-minimal)

- Dashboard summaries: counts only (invitations sent, RSVP yes/no/pending,
  seats held/confirmed, graduates published) — no names in aggregate cards.
- Exports: invitation households (label + response + seats), graduates
  (approved fields only). Allergy/accessibility/note fields excluded from
  broad exports and accessible only via a narrow operational view.

## Blocker

This remains a proposal until the organizer confirms: (1) the auth provider
and admin roles, (2) the audit/retention policy, and (3) that a server-side
admin layer (edge function or secure backend) will host these operations. A
client-side "admin" with the anon key would violate the access model and is
explicitly not proposed.
