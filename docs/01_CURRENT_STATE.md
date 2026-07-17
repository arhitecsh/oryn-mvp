# Current State

Last updated: 2026-07-17

## Status

ORYN MVP 0.1 is a frontend prototype for validating Capture, Today, Work, Money, and People with real creative freelancers.

The V1 Development Tree (B1-B15) and shared project context are now in `main`.

- B2 Today Surface is merged.
- B3 Capture -> Draft Situation is merged.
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
- `lib/capture-parser.ts` - deterministic prototype parser
- `lib/capture-adapter.ts` - draft and Artifact adapter over the local parser
- `lib/types.ts` - current TypeScript product types
- `docs/V1_DEVELOPMENT_TREE.md` - canonical task order and acceptance criteria

## Immediate next step

1. Run manual mobile QA for B3: paste a booking message, edit a draft field, confirm it, then repeat it to confirm duplicate prevention.
2. Start B4 Situation Detail Screen only after confirming the minimal data-model boundary needed for its assertions, people, money, and watches panels.

## Product direction

Keep the mobile-first soft-premium experience. Do not add backend, payments, messenger integrations, or complex AI infrastructure before the core Capture flow is validated with 5-10 real users.
