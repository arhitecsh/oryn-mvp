# Current State

Last updated: 2026-07-22

## Status

The product has been renamed publicly from ORYN to `telltrack`. The repository
is a mobile-first frontend prototype transitioning from a booking-card model to
the State OS architecture and Work Memory product direction.

The visible telltrack rebrand is implemented in the primary runtime journey.
Legacy ORYN filenames, component identifiers, and historical docs remain until
a separate mechanical migration is justified. The current telltrack storage
key reads the legacy ORYN key as a compatibility fallback.

The product currently demonstrates Today, Work, Capture, Situation Detail,
People, and Money. Production persistence, auth, sync, native iOS packaging,
notifications, and App Store distribution are not implemented.

## Repository truth

Implemented on `main`:

- Next.js, React, TypeScript, Tailwind, mobile app shell;
- Today surface with Know / Decide / Do / Watch signals;
- Work list and Situation Detail behavior;
- Capture -> editable draft with source, confidence, corrections, and duplicate
  prevention;
- local Artifact storage;
- People <-> Situation navigation and derived money summaries;
- Money <-> Situation drill-down and local payment-state updates;
- localStorage persistence and clean tester mode;
- deterministic Russian/English parser;
- transitional Capture API boundary with canonical request validation,
  deterministic RU/EN extraction fallback, and response validation;
- optional Work Context with a neutral default and no profession onboarding
  gate;
- canonical schema-versioned Artifact, Assertion, Situation, Person,
  MoneyRecord, Track, Event, API error, and export contracts;
- tested adapter from the legacy WorkItem runtime into the canonical V1 bundle;
- duplicate detection and explicit Track lifecycle transition helpers.
- Vercel/build repair on PR #8: lockfile synchronized with the added `zod`
  dependency, AI route schema import corrected, and unreachable Capture checks
  removed; typecheck, production build, and existing smoke tests pass locally.

Important transition boundary:

- the runtime remains substantially `WorkItem`-backed;
- the canonical Artifact / Assertion / Situation / Person / MoneyRecord / Track /
  Event model is defined and validated, but is not yet the runtime persistence
  store;
- PR #6 is titled as a B1 Situation data-model migration, but its merged content
  is primarily the initial AI Capture layer. Treat completion by acceptance
  criteria and code, not by PR title.

Not implemented:

- production database and migrations;
- authentication and per-user authorization;
- server-backed CRUD and synchronization;
- production-grade AI extraction evaluation and observability;
- an external AI model provider (the current API uses the deterministic
  fallback intentionally rather than returning fake model output);
- image, file, or production voice ingestion;
- push notifications and background Watch execution;
- widget, Share Extension, App Intents, or native iOS shell;
- subscription, privacy/legal launch package, TestFlight, or App Store submission.

## Current code map

Preserve:
- white/cream base
- pastel fills
- rounded UI
- gradient progress bars
- black Record button with white inner dot and gradient ring
- minimal Today
- Money details hidden by default
- People as avatar rows
- Work with status/calendar views

Avoid:
- dark cyber dashboard
- generic CRM look
- finance/accounting feel
- dense stats on first screen
- too many numbers in Today

- `components/oryn-prototype.tsx` - app state and orchestration
- `components/capture-sheet.tsx` - Capture and editable draft preview
- `components/app-shell.tsx` - mobile frame and Today / Work / Money / People nav
- `components/screens.tsx` - primary surfaces
- `components/screens/SituationDetailScreen.tsx` - assertions, people, money,
  watches, actions, and history
- `lib/types.ts` - current application types, still including legacy WorkItem
- `lib/state-contracts.ts` - canonical backend-facing V1 records
- `lib/state-contract-schemas.ts` - API and persistence Zod boundaries
- `lib/work-item-state-adapter.ts` - temporary compatibility adapter
- `lib/capture-parser.ts` - deterministic parser
- `lib/capture-adapter.ts` - local draft and Artifact adapter
- `lib/ai-capture-api.ts` and `app/api/ai-capture/route.ts` - transitional
  extraction boundary ready for a provider adapter
- `docs/engineering/REPO_CONTEXT_MAP.md` - fast source map for humans and agents
- `docs/engineering/CHANGE_HANDOFF_LOG.md` - compact rolling implementation log
- `docs/V1_DEVELOPMENT_TREE.md` - planned engineering sequence

## Changes in this branch (B9A backend vertical slice)

- Supabase client with auth (email/password login and registration)
- Session persisted across refresh via Supabase cookies
- Auth screen (login/register) gating the app when Supabase is configured
- Capture → Artifact → Assertions → Situation persisted to Supabase
- Situations reloaded from Supabase after page refresh
- Idempotency via `ON CONFLICT DO NOTHING` on artifacts(owner_id, client_request_id) and situations(owner_id, client_request_id)
- Profiles auto-created on user signup via database trigger
- Reverse adapter `adaptV1StateToWorkItem` for loading Supabase data back into the WorkItem-based runtime
- Environment-configurable: app falls back to local-only mode if NEXT_PUBLIC_SUPABASE_URL/ANON_KEY are not set

### New files
- `lib/supabase-client.ts` - Supabase client singleton
- `lib/supabase-types.ts` - DB row TypeScript interfaces  
- `lib/supabase-persistence.ts` - save/load V1 bundles from Supabase
- `lib/auth-context.tsx` - React auth context provider
- `components/auth-screen.tsx` - login/register UI
- `supabase/migrations/20260723000001_add_profiles_trigger_and_client_request_id.sql` - profiles trigger + situations client_request_id

### Modified files
- `app/layout.tsx` - wrapped in AuthProvider
- `components/oryn-prototype.tsx` - Supabase persistence integration, auth gate
- `lib/work-item-state-adapter.ts` - added `adaptV1StateToWorkItem` reverse adapter

### Not implemented (out of scope for this slice)
- People/Money/Tracks/Events tables and persistence
- AI provider integration
- Image/voice/file ingestion
- Push notifications
- Full deletion of legacy WorkItem runtime
- Universal localStorage sync
- Complex event-sourcing architecture

## Immediate next step

Continue with B10A: People & Money persistence, or B11A: Track & Events persistence.
Verify the full capture→reload flow against a live Supabase project.

## Product direction

The public product direction is `telltrack`, with `Work Memory` as the category
hypothesis and `State OS` as the internal architecture. The next product
improvements should reinforce:

Product direction drivers:
- State Delta instead of dashboard scanning;
- clear source/fact/inference/decision layers;
- an explicit `telltrack has it` responsibility moment for Tracks/Watches;
- material-change-only notifications;
- compounding memory through corrections, decisions, and outcomes.

The full research is stored in
`docs/research/ORYN_VALUE_UNIQUENESS_PSYCHOLOGY_2026.md`.
