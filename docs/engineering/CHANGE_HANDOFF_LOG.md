# Change Handoff Log

Compact, append-only context for the next human or coding agent. Newest entries
go first. Keep each entry under twelve lines; detailed decisions belong in
`docs/03_DECISIONS.md`.

Every agent must prepend an entry after tracked implementation, contract,
configuration, migration, or meaningful documentation changes. A final answer
or PR description is not a substitute for this repository-local handoff.

## 2026-07-23 - B9A backend vertical slice (auth + capture persistence)

- Outcome: Supabase auth (email/password), Capture → Artifact → Assertions → Situation persistence, idempotency, reload after refresh. Auth screen gates the app when Supabase is configured; local-only fallback without env vars.
- Runtime/data changes: `@supabase/supabase-js` added; Supabase client, auth context, persistence layer, auth screen. New migration adds profiles auto-create trigger and situations.client_request_id dedup constraint. `adaptV1StateToWorkItem` reverse adapter added. oryn-prototype.tsx saves captures to Supabase after local state update; loads situations on mount when authenticated.
- Verification: `pnpm typecheck`, `pnpm build`, `pnpm test:prebackend` all pass. Live DB verification requires a Supabase project with env vars — skipped locally.
- Remaining risk: not tested against live Supabase (no project URL/anon key). money captures not saved to Supabase. People/Money/Tracks/Events persistence not implemented. Legacy WorkItem runtime partially remains.
- Next: apply migration to a Supabase project, set env vars, verify capture→reload flow. Then B10A: People & Money persistence.

## 2026-07-22 - B7A Supabase core schema and RLS

- Outcome: first Supabase migration with profiles, artifacts, situations,
  situation_artifacts assertions, owner-based RLS, and idempotency support.
- Runtime/data changes: `supabase/config.toml` created;
  `supabase/migrations/20260722000001_create_core_tables.sql` — 5 tables with
  UUID PKs, schema_version, owner_id FK→auth.users, timestamps, dedup
  constraint on artifacts(owner_id, client_request_id), assertion epistemic/
  lifecycle status, confidence, source references, updated_at triggers.
  RLS enabled on every table; policies enforce owner-only select/insert/update/
  delete with auth.uid(). `test:migration` script added to validate schema;
  `test:prebackend` extended to include it.
- Docs: `REPO_CONTEXT_MAP.md` updated with backend schema row; `V1_DATA_CONTRACT.md`
  annotated with B7A coverage table.
- Verification: `pnpm typecheck`, `pnpm test:prebackend` (6 suites, all pass),
  `pnpm build` pass. Live DB verification skipped — Docker not available locally.
- Remaining risk: migration not applied against a live Supabase instance;
  Docker availability required for `supabase start`. No people, money_records,
  tracks, or events tables yet — covered in subsequent B? migrations.
- Next: B8A — Supabase SSR auth, login, session persistence, protected routes.

## 2026-07-22 - reconcile pre-backend branch with latest main

- Outcome: merge the latest T1/B3/AI Capture work from `main` without restoring
  mandatory profession onboarding or the superseded post-B15 App Store delay.
- Runtime: kept Capture-first first use, current telltrack storage keys with a
  legacy ORYN fallback, source-linked Capture, and current Today/Situation UI.
- Docs: retained the four-month App Store V1 decision and removed the duplicate
  contradictory Decision 007 introduced by the incoming history.
- Verification: typecheck, all pre-backend smoke tests, production build, merge
  marker scan, contradiction scan, and diff check pass.
- Remaining risk: external AI provider and canonical backend persistence remain
  intentionally unimplemented.
- Next: merge this reconciliation PR, then begin auth/schema/RLS vertical slice.

## 2026-07-22 - mandatory agent orientation protocol

- Outcome: make context-map reading and compact handoff writing mandatory for
  every coding agent and delegated subagent.
- Runtime/data changes: none.
- Docs: protocol surfaced in `AGENTS.md`, `CLAUDE.md`, `README.md`, this log,
  the repository map, and the pull request template.
- Verification: documentation links and git diff checked.
- Remaining risk: compliance is procedural; reviewers must keep the PR
  checklist honest.
- Next: use the protocol for the backend auth/schema/RLS vertical slice.

## 2026-07-22 - telltrack pre-backend readiness

- Outcome: remove the profession gate and establish a neutral Capture-first
  path before production persistence.
- Runtime: visible telltrack brand; optional Work Context; empty Capture guard;
  canonical State OS contracts, Zod boundaries, legacy adapter, source-linked
  draft Assertions, duplicate and Track-transition helpers.
- Docs: profession strategy, V1.1 profession packs, freemium hypotheses,
  pre-backend plan, and V1 data contract added.
- Verification: typecheck, all pre-backend smoke tests, and production build
  pass. RU/EN Capture and 393x852 / 430x932 mobile flows were checked with no
  final console errors.
- Remaining risk: local runtime still writes legacy WorkItem state; backend must
  write canonical source-linked records.
- Next: publish the scoped PR, then begin the auth/schema/RLS vertical slice.

## Entry template

### YYYY-MM-DD - outcome

- Outcome:
- Runtime/data changes:
- Docs/decisions:
- Verification:
- Remaining risk:
- Next:
