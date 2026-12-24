# v0.2.16 — Engineering Assurance and Governance Hardening

**Release posture: NO-GO.** This work is a release-hardening change set, not a feature expansion. It must not be promoted as a production release until every P0 acceptance condition below has objective evidence.

## Implemented in this branch

- Removed `typescript.ignoreBuildErrors` from `next.config.mjs`. A production build can no longer silently bypass Next.js TypeScript validation.
- Extended the required pull-request CI job to run the production build after dependency installation, standalone typecheck, and Node unit tests.
- Updated the README to reflect the current Supabase development-project status and to distinguish checked-in SQL tests from tests that have actually run.

The CI build uses non-secret placeholder Supabase URL and publishable-key values. Those values exist only to make a build independent of a live tenant; they are not deployment credentials and must never be used for runtime traffic.

## P0 work still required

### 1. Restore and reconcile the development database

The connected Supabase project **Atlas Sanctum Development** reported `INACTIVE` on 11 December 2026. The live schema and migration history are therefore unverified. Do not apply new migrations or claim that SQL integration tests pass until the project is restored and reconciled.

Tracked in [#39 — Restore and reconcile the Atlas Sanctum development database](https://github.com/ObiwanKenobee/atlas-sanctum-ym/issues/39).

Required evidence:

- Confirmed development-environment identity and healthy project status.
- Live migration history reconciled against all checked-in migrations.
- Tables, constraints, indexes, RLS, policies, grants, functions, triggers, and extensions inspected.
- Security, performance, and health advisor output reviewed.
- All SQL authorization suites pass against an isolated development environment using synthetic fixtures with verified cleanup.

### 2. Move functional-role authority out of user-editable profile data

The current onboarding endpoint accepts a user-selected functional-role value and persists it to `workspace_profiles.role`. Existing project-creation and project-member assignment paths read that value when creating `project_memberships.functional_role`. This is not an acceptable source of institutional authority.

Tracked in [#40 — Make functional roles institutionally assigned, not self-selected](https://github.com/ObiwanKenobee/atlas-sanctum-ym/issues/40).

The correction requires a coordinated migration, server-side assignment/revocation path, project-scoped authorization, audit attribution, conservative handling of legacy role values, and SQL tests. Do not make a UI-only change or promote legacy self-selected roles to verified capabilities. Existing database behavior remains unchanged in this branch.

### 3. Preserve the evidence-review review gate

[PR #38](https://github.com/ObiwanKenobee/atlas-sanctum-ym/pull/38) remains a separate draft. It must not be marked ready or merged merely because this assurance branch passes application CI. It needs independent substantive review, role-authority reconciliation, and its own green CI evidence.

## Required release evidence

Run from the repository root:

```bash
corepack pnpm install --frozen-lockfile
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
```

The pull-request CI workflow now executes these gates in order. The SQL suites are not currently part of that workflow because a disposable Supabase test environment has not yet been provisioned.

Release approval requires:

- Green CI for frozen install, typecheck, unit tests, and production build.
- Reconciled development database and reviewed advisor output.
- Passing SQL tests for tenant isolation, project membership, evidence, evidence review, decision authoring/approval, and append-only audit behavior.
- Institutionally controlled role assignment and revocation enforced by PostgreSQL.
- Independent review and green checks for PR #38.
- A named pilot owner, authorized real-world data, and a verified operational outcome before any impact claim.

## Change boundaries

This branch does **not**:

- Apply a database migration or modify a Supabase project.
- Change production data or credentials.
- Merge PR #38 or promote any deployment.
- Claim a live schema has been inspected while the development database is inactive.
- Claim the SQL suites or the new production build have passed before CI reports their result.

The release remains NO-GO while any P0 item is open.
