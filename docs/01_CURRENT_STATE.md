# Current State

Last updated: 2026-07-11

## Status

ORYN MVP 0.1 exists as a frontend prototype.

### Recent Work (Not Merged)

**branch: feature/B1-situations-data-model** (unpushed)

- Created `docs/V1_DEVELOPMENT_TREE.md` — full development tree B1-B15 with leaf tasks
- Created `handoffs/B1_HANDOFF.md` — notes on B1 scope and rollout plan
- Attempted B1 (types migration) — reverted to HEAD to preserve existing code

**No code changes merged.** The prototype is unchanged from `main`.

### What actually exists in code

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
- localStorage persistence
- phone testing command

Not implemented:
- backend, auth, database
- real AI extraction
- file/image parsing
- payments
- Telegram/WhatsApp integration
- Watch/glasses

### Current design direction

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

### Current code map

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
