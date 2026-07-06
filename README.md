# ORYN MVP

ORYN is a mobile-first AI booking assistant and work operating system for models, creators, photographers, stylists, freelancers, and small creative teams.

Working name: ORYN. The name may change later.

## Core idea

The user forwards, pastes, speaks, or uploads a work-related message.

ORYN turns that input into:

- clean job cards
- missing-information checks
- follow-ups
- payment tracking
- contact memory
- private work archive
- simple tactical guidance

## Current product status

The current version is a polished frontend prototype for UX/product testing.

It is not a production backend app yet.

Current stack:

- Next.js
- React
- TypeScript
- Tailwind CSS
- lucide-react icons
- local mock data
- browser localStorage persistence

Not implemented yet:

- backend
- auth
- real AI API
- database
- payments
- production data sync

## Main navigation

Current mobile tabs:

- Radar
- Cards
- Money
- People
- Archive

## Current design direction

Preserve:

- mobile-first layout
- soft pastel premium palette
- rounded controls
- minimal first-screen density
- black Record button with inner white dot and gradient ring
- simplified Radar / Money separation
- Cards status and calendar views
- People as avatar rows

Avoid:

- generic CRM feel
- heavy accounting / finance software feel
- dense dashboard full of numbers
- dark cyber dashboard direction
- too many stats on Radar
- hard borders everywhere

## Project docs

Read these before working:

- AGENTS.md
- CLAUDE.md
- docs/00_PRODUCT_BRIEF.md
- docs/01_CURRENT_STATE.md
- docs/02_BACKLOG.md
- docs/03_DECISIONS.md
- docs/04_ARCHITECTURE.md
- docs/05_DATA_MODEL.md
- docs/06_UI_SPEC.md
- docs/07_AI_LOGIC.md
- docs/08_TEST_PLAN.md
- docs/09_HANDOFF_TEMPLATE.md

## How to run

Install dependencies:

```bash
pnpm install
```

Run locally:

```bash
pnpm dev
```

Run for phone testing on same Wi-Fi:

```bash
pnpm dev:phone
```

Verify:

```bash
pnpm build
pnpm typecheck
```

## Current priority

Push the existing prototype to GitHub, deploy to Vercel, and run light testing with 5-10 real users before adding backend complexity.
