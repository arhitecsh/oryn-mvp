# Current State

Last updated: 2026-07-18

## Status

ORYN is a mobile-first frontend prototype transitioning from a booking-card
model to ORYN State OS.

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
- initial AI Capture API/fallback implementation and Zod schemas.
- Vercel/build repair on PR #8: lockfile synchronized with the added `zod`
  dependency, AI route schema import corrected, and unreachable Capture checks
  removed; typecheck, production build, and existing smoke tests pass locally.

Important inconsistency:

Implemented:
- Next.js app
- React components
- TypeScript types (original: ModeKey, TabKey, WorkStatus, PaymentStatus, CaptureContext, CaptureTab, UserProfile, ModeOption, WorkItem, Person, MoneyRecord, PortfolioItem)
- Tailwind styling
- mobile-first app shell
- landing screen
- onboarding screen
- bottom navigation with Today, Work, centered Capture, Money, People
- Today tab
- Work tab
- Money tab
- People tab
- Archive screen reachable from a secondary Today action
- Capture bottom sheet
- polished protruding central Capture button
- compact multi-select onboarding and work-mode switcher
- simple local parser
- improved Capture date and missing-field parsing for English/Russian tester examples
- expanded deterministic Capture parsing for Russian money, currency, hourly-rate, time-range, and brand/client examples
- Capture closes after successful work, money, or duplicate-confirm actions while staying open for insufficient input
- duplicate prevention for repeated Capture card confirmation
- linked Money records can open their source Work detail when a work item created the payment row
- dynamic current date on Today
- neutral fictional mock data
- clean tester mode at `?test=clean`
- empty tester state with separate localStorage
- compact tester intro card in empty Today/Work
- first-test naming pass: Radar is now visible as Today, Cards as Work, and Capture Paste as Text
- reset test data action for clean tester mode
- lightweight parser smoke test script
- localStorage persistence
- phone testing command
- the runtime remains substantially `WorkItem`-backed;
- the full canonical Artifact / Observation / Entity / Assertion / Situation /
  Watch model is not yet the single application data contract;
- PR #6 is titled as a B1 Situation data-model migration, but its merged content
  is primarily the initial AI Capture layer. Treat completion by acceptance
  criteria and code, not by PR title.

Not implemented:

- production database and migrations;
- authentication and per-user authorization;
- server-backed CRUD and synchronization;
- production-grade AI extraction evaluation and observability;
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
- `lib/capture-parser.ts` - deterministic parser
- `lib/capture-adapter.ts` - local draft and Artifact adapter
- `lib/ai-capture-api.ts` and `app/api/ai-capture/route.ts` - initial AI layer
- `docs/V1_DEVELOPMENT_TREE.md` - planned engineering sequence

## Immediate next step

Before adding Supabase schema, reconcile the real data contract and verify the
merged frontend/AI flows:

Main files:
- `app/page.tsx` — renders OrynPrototype
- `app/globals.css` — global Tailwind and base visual style
- `components/oryn-prototype.tsx` — main state and app orchestration
- `components/app-shell.tsx` — mobile frame, header, bottom navigation, centered Capture button
- `components/screens.tsx` — landing, onboarding, Today, Work, Money, People, Archive screens, compact mode switcher
- `components/capture-sheet.tsx` — capture modal / bottom sheet
- `components/ui.tsx` — shared UI components
- `lib/types.ts` — TypeScript product types
- `lib/mock-data.ts` — demo data
- `lib/capture-parser.ts` — local prototype parser with English/Russian date and booking-term hints
- `scripts/parser-smoke-test.mjs` — focused parser regression checks without new dependencies

Next steps:
1. Run build, typecheck, parser/AI checks, and manual mobile QA for Today,
   Capture, Situation Detail, People, and Money.
2. Compare the real `lib/types.ts` contract with B1 acceptance criteria.
3. Decide and document the minimal canonical V1 schema before B7 migrations.
4. Preserve the four-month App Store target by timeboxing reconciliation; do not
   turn it into a redesign cycle.

## Product direction

The product direction is ORYN State OS with Professional Continuity as the
current category hypothesis. The next product improvements should reinforce:

Next after merge:
- B2: Frontend transition — Radar → Today surface
- B3: Capture → Draft Situation (implemented, see below)
- B4: Situation Detail Screen

## B3 status (2026-07-17)

B-tree B3 (Capture → Draft Situation) implemented:

- lib/capture-adapter.ts: parseCaptureToDraftSituation, applyDraftCorrections, makeArtifactFromCapture
- new types: Artifact, DraftSituation, DraftField, AssertionKind; WorkItem.artifactId
- CaptureSheet: draft preview with confidence badge, per-field kind chips (From message / Guess / Corrected), inline correction, source snippet
- oryn-prototype: artifacts persisted in localStorage, corrected drafts become work cards, cardsCorrected metric, duplicate prevention extended with client+date
- verified: pnpm build, pnpm typecheck, pnpm test:parser — all pass

Next per tree: B4 — Situation Detail Screen.

Product direction drivers:
- State Delta instead of dashboard scanning;
- clear source/fact/inference/decision layers;
- an explicit "ORYN has it" responsibility moment for Watches;
- material-change-only notifications;
- compounding memory through corrections, decisions, and outcomes.

The full research is stored in
`docs/research/ORYN_VALUE_UNIQUENESS_PSYCHOLOGY_2026.md`.
