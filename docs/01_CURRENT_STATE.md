# Current State

Last updated: 2026-07-17

## Status

ORYN MVP 0.1 is a frontend prototype for validating Capture, Today, Work, Money, and People with real creative freelancers.

The V1 Development Tree (B1-B15) and shared project context are now in `main`.

- B2 Today Surface is merged.
- B3 Capture -> Draft Situation is merged.
- B4 Situation Detail Screen is merged.
- B5 People <-> Situation Link is merged.
- B6 Money Layer <-> Situation Link is implemented on `feature/B6-money-link` (pending review). This completes Phase 1 (B1-B6).
- PR #1 completed roadmap and documentation setup only.
- The full B1 Situation data-model migration is still planned; the app remains primarily `WorkItem`-backed.

## Current implementation

Implemented:

- Next.js, React, TypeScript, Tailwind, mobile-first app shell
- Today, Work, Capture, Money, People, and Archive surfaces
- localStorage persistence and clean tester mode at `?test=clean`
- deterministic Russian/English Capture parsing with parser smoke tests
- editable Capture draft with confidence, source snippet, inline corrections, and duplicate prevention
- text Artifacts stored locally and linked to captured work cards
- Situation Detail screen (B4): assertions with confirm/retract, linked person, money breakdown, watches with add-watch, proposed action approval, and event history/timeline
- People <-> Situation link (B5): person detail shows linked situations, expected/received money, and opens a situation; people derived live from situations so links never go stale
- Money <-> Situation link (B6): Money details show Overdue/Invoiced/Expected/Received buckets with totals and per-situation drill-down; tapping a record opens its situation; snapshot stats derived from records
- local Money and follow-up flows

Not implemented:

- backend, auth, database, or Supabase
- real AI extraction or model-provider integration
- image or file parsing
- notifications, calendar sync, messaging integrations, or payments

## Current code map

- `components/oryn-prototype.tsx` - app state and orchestration
- `components/capture-sheet.tsx` - Capture flow and editable draft preview
- `components/app-shell.tsx` - mobile frame and navigation
- `components/screens.tsx` - Today, Work, Money, People, and Archive screens
- `components/screens/SituationDetailScreen.tsx` - Situation detail (assertions, people, money, watches, actions, history) + card edit panel
- `lib/people-utils.ts` - derives People from Situations (link + money summary)
- `lib/money-utils.ts` - Money aggregation buckets + snapshot from records
- `lib/capture-parser.ts` - deterministic prototype parser
- `lib/capture-adapter.ts` - draft and Artifact adapter over the local parser
- `lib/types.ts` - current TypeScript product types
- `docs/V1_DEVELOPMENT_TREE.md` - canonical task order and acceptance criteria

## Immediate next step

1. Review + manual mobile QA for B6: open Money, Show details, expand a bucket (Overdue/Invoiced/Expected/Received), tap a linked record to open its situation, mark one paid and confirm it moves to Received.
2. Phase 1 (B1-B6) is functionally complete; next is Phase 2 (B7 Supabase schema). Do not start backend before the mobile QA pass across B4-B6 and a green product review.

## Product direction

Keep the mobile-first soft-premium experience. Do not add backend, payments, messenger integrations, or complex AI infrastructure before the core Capture flow is validated with 5-10 real users.
