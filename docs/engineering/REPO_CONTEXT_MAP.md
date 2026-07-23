# Repository Context Map

Last updated: 2026-07-22

## Purpose

This is the fastest entry point for humans and coding agents. Do not read the
entire repository by default. Start here, inspect the current git diff, then
open only the files listed for the task.

## Mandatory agent memory protocol

All agents must follow this loop:

`Orient -> Read only the mapped scope -> Change -> Verify -> Record handoff`

- **Before work:** inspect branch/status/diff, read this map, then read only the
  newest handoff entry and mapped files for the task.
- **After tracked changes:** prepend one entry to
  `docs/engineering/CHANGE_HANDOFF_LOG.md` before reporting completion.
- **Update this map only when needed:** file ownership, topology, contracts,
  commands, verification paths, or recommended read order changed.
- **Do not use the map as a changelog:** implementation details and temporary
  notes belong in the handoff; durable decisions belong in
  `docs/03_DECISIONS.md`.

This protocol is repeated in root `AGENTS.md`, `CLAUDE.md`, `README.md`, and the
pull request template so a newly connected agent encounters it immediately.

## Five-minute read order

1. `git status` and the latest relevant commits;
2. this file;
3. `docs/engineering/CHANGE_HANDOFF_LOG.md`;
4. `docs/01_CURRENT_STATE.md`;
5. the specific code and contract files named below.

Read `docs/TELLTRACK_MASTER_CONTEXT.md` only for a product-level decision or a
conflict that the compact files cannot resolve. Read research and backlog files
only when the task explicitly concerns them.

## Runtime map

| Area | Entry points | Supporting logic | Verification |
|---|---|---|---|
| App orchestration | `components/oryn-prototype.tsx` | `lib/mock-data.ts`, `lib/types.ts` | `pnpm typecheck` |
| Shell/navigation | `components/app-shell.tsx` | `components/ui.tsx`, `app/globals.css` | mobile QA |
| First use/Capture | `components/capture-sheet.tsx` | `lib/capture-adapter.ts`, `lib/capture-parser.ts`, `lib/ai-capture-api.ts`, `app/api/ai-capture/route.ts` | `pnpm test:parser` |
| Today/Work | `components/screens/TodayScreen.tsx`, `components/screens.tsx` | `lib/today-signals.ts`, `lib/duplicate-detection.ts` | `pnpm test:signals` |
| Situation detail | `components/screens/SituationDetailScreen.tsx` | `lib/payment-sync.ts`, `lib/track-transitions.ts` | `pnpm test:money` |
| People/Money | `components/screens.tsx` | `lib/people-utils.ts`, `lib/money-utils.ts`, `lib/payment-sync.ts` | `pnpm test:people`, `pnpm test:money` |
| Canonical State OS contract | `lib/state-contracts.ts` | `lib/state-contract-schemas.ts`, `lib/work-item-state-adapter.ts` | `pnpm test:state-contract` |
| Auth/Session | `lib/auth-context.tsx`, `components/auth-screen.tsx` | `lib/supabase-client.ts` | `pnpm typecheck` |
| Supabase persistence | `lib/supabase-persistence.ts`, `lib/supabase-types.ts` | `lib/work-item-state-adapter.ts`, `lib/state-contracts.ts` | `pnpm typecheck` |
| Backend schema/RLS | `supabase/migrations/20260722000001_create_core_tables.sql`, `supabase/migrations/20260723000001_add_profiles_trigger_and_client_request_id.sql` | `supabase/config.toml`, `docs/engineering/V1_DATA_CONTRACT.md` | `pnpm test:migration` |
| Pre-backend design | `docs/engineering/V1_DATA_CONTRACT.md` | `docs/04_ARCHITECTURE.md`, `docs/05_DATA_MODEL.md`, `docs/engineering/PRE_BACKEND_AND_PHASE_2_PLAN.md` | `pnpm test:prebackend` |

## Current implementation truth

- Public brand: `telltrack`; internal architecture: State OS; category
  hypothesis: Work Memory.
- Runtime remains locally persisted and substantially `WorkItem`-backed.
- Canonical Artifact / Assertion / Situation / Person / MoneyRecord / Track /
  Event contracts exist as the backend boundary.
- `workItemToStateBundle` is the temporary compatibility adapter. Do not add a
  second adapter or silently write a third shape. Reverse adapter
  `adaptV1StateToWorkItem` added for loading Supabase data back into WorkItem.
- Profession selection is not onboarding. Work Context is optional, neutral by
  default, and may tune parsing/configuration without forking schemas or UI.
- B7A+B9A migrations (profiles, artifacts, situations, situation_artifacts,
  assertions) with owner-based RLS, profiles auto-create trigger, and
  client_request_id dedup on artifacts and situations. Supabase config is
  initialized; Docker required for supabase start.
- Auth (email/password login/registration) implemented with Supabase client,
  persisted sessions, and auth screen gating the app. Falls back to local-only
  mode when env vars are not set.
- Capture → Artifact → Assertions → Situation saved to Supabase after local
  state update. Situations loaded from Supabase on page refresh.
- People, Money, Tracks, Events persistence, native packaging, notifications,
  widget, and App Store delivery are not implemented yet.

## Product and engineering invariants

- Preserve the raw Artifact separately from AI interpretation.
- Assertions point to evidence; uncertainty remains visible.
- Situations are living state, not renamed task cards.
- Capture never requires a profession choice before first value.
- `Captured` is not `Tracking`; a Track requires an explicit responsibility
  contract and valid status transition.
- External side effects require approval and idempotency.
- No secrets, real PII, or production content in git, fixtures, logs, or
  analytics.

## Task-specific source files

| Task | Read first |
|---|---|
| Product/positioning | `docs/03_DECISIONS.md`, `docs/TELLTRACK_MASTER_CONTEXT.md` |
| First-use or profession UX | `docs/strategy/PROFESSION_STRATEGY.md`, `docs/06_UI_SPEC.md`, `components/oryn-prototype.tsx`, `components/screens.tsx` |
| AI extraction | `docs/07_AI_LOGIC.md`, `lib/state-contract-schemas.ts`, Capture files above |
| Backend/auth/RLS | `docs/engineering/PRE_BACKEND_AND_PHASE_2_PLAN.md`, `docs/engineering/V1_DATA_CONTRACT.md`, `docs/04_ARCHITECTURE.md` |
| iOS/Siri/widget | `docs/TELLTRACK_MASTER_CONTEXT.md`, `docs/ROADMAP_4_MONTH_APP_STORE.md` |
| Pricing | `docs/strategy/FREEMIUM_AND_MONETIZATION.md` |
| Deferred ideas | `docs/backlog/IDEA_BACKLOG_NOT_FOR_V1.md` |

## Change protocol

After meaningful work:

1. update `docs/engineering/CHANGE_HANDOFF_LOG.md` with one compact entry;
2. update `docs/01_CURRENT_STATE.md` if implementation truth changed;
3. update this map only if file ownership, contracts, or read paths changed;
4. record product/architecture decisions in `docs/03_DECISIONS.md`;
5. run the smallest relevant test, then `pnpm test:prebackend` before backend or
   release-boundary changes.

Keep the handoff factual: outcome, files, verification, remaining risk, next
task. Do not copy the full diff into documentation.
