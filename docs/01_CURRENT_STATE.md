# Current State

Last updated: 2026-07-08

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
- bottom navigation with Radar, Cards, centered Capture, Money, People
- Radar tab
- Cards tab
- Money tab
- People tab
- Archive screen reachable from a secondary Radar action
- Capture bottom sheet
- polished protruding central Capture button with soft event-horizon styling
- compact multi-select onboarding and work-mode switcher
- simple local parser
- improved Capture date and missing-field parsing for English/Russian tester examples
- duplicate prevention for repeated Capture card confirmation
- dynamic current date on Radar
- neutral fictional mock data
- clean tester mode at `?test=clean`
- empty tester state with separate localStorage
- compact tester intro card in empty Radar/Cards
- reset test data action for clean tester mode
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
- minimal Radar
- Money details hidden by default
- People as avatar rows
- Cards with status/calendar views

Avoid:

- dark cyber dashboard
- generic CRM look
- finance/accounting feel
- dense stats on first screen
- too many numbers in Radar

## Current code map

Main files:

- app/page.tsx — renders OrynPrototype
- app/globals.css — global Tailwind and base visual style
- components/oryn-prototype.tsx — main state and app orchestration
- components/app-shell.tsx — mobile frame, header, bottom navigation, centered Capture button
- components/screens.tsx — landing, onboarding, Radar, Cards, Money, People, Archive screens, compact mode switcher
- components/capture-sheet.tsx — capture modal / bottom sheet
- components/ui.tsx — shared UI components
- lib/types.ts — TypeScript product types
- lib/mock-data.ts — demo data
- lib/capture-parser.ts — local prototype parser with English/Russian date and booking-term hints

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
