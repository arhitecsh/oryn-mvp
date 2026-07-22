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

## Immediate next step

Begin the first backend vertical slice described in
`docs/engineering/PRE_BACKEND_AND_PHASE_2_PLAN.md`:

1. create Supabase migrations for profiles, artifacts, situations, assertions,
   people/relations, money records, events, and Tracks;
2. add auth/session handling and RLS for every owned record;
3. persist `Capture -> Artifact -> Assertions -> Situation -> reload` using the
   canonical contracts;
4. prove two-user isolation, idempotent Capture requests, source preservation,
   export, and deletion before expanding integrations.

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
