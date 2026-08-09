-- 0006 — Admin/audit groundwork (Phase 8, optional P1).
--
-- STATUS: groundwork only. The organizer has NOT yet confirmed the auth
-- provider or roles (see docs/admin-roles.md). This migration is forward-only
-- and additive: it creates an audit table and prepares RLS so that once an
-- auth provider is chosen and roles confirmed, admin access can be switched on
-- without reshaping the schema. No authenticated/admin paths are granted here
-- that would weaken the current anon-fail-closed posture.

-- Audit trail for sensitive organizer actions (token issuance/revocation,
-- graduate consent publish/revoke, exports, destructive operations).
create table if not exists public.admin_audit (
  id            bigint generated always as identity primary key,
  actor_role    text not null,             -- e.g. 'organizer', 'admin'
  action        text not null,             -- e.g. 'invitation_revoke'
  target_type   text not null,             -- e.g. 'invitation', 'graduate_profile'
  target_id     uuid not null,             -- id only, never a raw token or PII
  detail        jsonb not null default '{}'::jsonb,
  created_at    timestamptz not null default now()
);

-- RLS: fail closed by default. When auth is enabled, an `authenticated`
-- organizer/admin policy is added here (or in a follow-up migration) so the
-- browser anon key can never write or read the audit trail.
alter table public.admin_audit enable row level security;

create policy "no anon read of admin_audit"
  on public.admin_audit for select to anon using (false);
create policy "no anon write of admin_audit"
  on public.admin_audit for all to anon using (false);

-- No grants to anon. The `authenticated` role and `organizer`/`admin` grants
-- are added once the auth provider and roles are confirmed.