# Current State

Last updated: 2026-07-11

## Status

ORYN MVP 0.1 already exists as a frontend prototype.

The next step is not to start from zero.

The next step is to push the existing source code to GitHub, add structured project memory docs, deploy to Vercel, and prepare for testing.

## Current implementation

Implemented:

- Next.js app
- React components
- TypeScript types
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
- polished protruding central Capture button with soft event-horizon styling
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
- local reset flow
- phone testing command

Not implemented:

- backend
- auth
- Supabase
- OpenAI API
- real AI extraction
- database
- file/image parsing
- notifications
- calendar sync
- WhatsApp/Telegram/email integration
- payments

## Current design direction

Use soft premium mobile-first design.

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

## Current code map

Main files:

- app/page.tsx — renders OrynPrototype
- app/globals.css — global Tailwind and base visual style
- components/oryn-prototype.tsx — main state and app orchestration
- components/app-shell.tsx — mobile frame, header, bottom navigation, centered Capture button
- components/screens.tsx — landing, onboarding, Today, Work, Money, People, Archive screens, compact mode switcher
- components/capture-sheet.tsx — capture modal / bottom sheet
- components/ui.tsx — shared UI components
- lib/types.ts — TypeScript product types
- lib/mock-data.ts — demo data
- lib/capture-parser.ts — local prototype parser with English/Russian date and booking-term hints
- scripts/parser-smoke-test.mjs — focused parser regression checks without new dependencies

## Immediate next step

Deploy or open the public prototype with the clean tester URL:

`?test=clean`

Use that URL for the first 5-10 tester sessions so each browser starts without demo cards or prefilled money records.

## Next Codex task

After the repo exists, Codex should do B-001 from the backlog:

Repo hygiene and project memory setup.

It should not redesign the app.
It should not add backend.
It should not rewrite the current prototype.

## B3 status (2026-07-17)

B-tree B3 (Capture → Draft Situation) implemented by Claude:

- lib/capture-adapter.ts: parseCaptureToDraftSituation, applyDraftCorrections, makeArtifactFromCapture
- new types: Artifact, DraftSituation, DraftField, AssertionKind; WorkItem.artifactId
- CaptureSheet: draft preview with confidence badge, per-field kind chips (From message / Guess / Corrected), inline correction, source snippet
- oryn-prototype: artifacts persisted in localStorage, corrected drafts become work cards, cardsCorrected metric, duplicate prevention extended with client+date
- verified: pnpm build, pnpm typecheck, pnpm test:parser — all pass

Next per tree: B4 — Situation Detail Screen.
