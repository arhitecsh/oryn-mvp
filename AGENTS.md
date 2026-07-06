# AGENTS.md

You are working on ORYN MVP.

## Product

ORYN is a mobile-first AI booking assistant and work operating system for models, creators, photographers, stylists, freelancers, and small creative teams.

It turns forwarded chats, pasted notes, screenshots, and voice-style inputs into:

- job cards
- missing-information checks
- follow-ups
- money tracking
- contacts
- private archive entries
- tactical work guidance

## Source of truth

Project docs are the source of truth.

Before coding, read:

- README.md
- docs/00_PRODUCT_BRIEF.md
- docs/01_CURRENT_STATE.md
- docs/02_BACKLOG.md
- docs/03_DECISIONS.md
- docs/04_ARCHITECTURE.md
- docs/06_UI_SPEC.md

Also read the main current source files:

- components/oryn-prototype.tsx
- components/screens.tsx
- components/app-shell.tsx
- components/capture-sheet.tsx
- components/ui.tsx
- lib/types.ts
- lib/mock-data.ts
- lib/capture-parser.ts

## Current implementation truth

The current app is a frontend prototype using mock data and localStorage.

Do not assume there is a backend, database, auth, or real AI integration.

## Non-negotiable product rules

1. Preserve the soft, premium, mobile-first design direction.
2. Preserve the simplified separation:
   - Radar = urgent work risk and replies
   - Money = balance, goal, unpaid, expected, progress
3. Preserve Capture as the core action.
4. Do not turn Capture into a generic chatbot.
5. Do not turn Oryn into generic CRM or finance software.
6. Keep the first screen low-density.
7. Keep changes small and scoped.
8. Do not rewrite the whole app unless explicitly requested.

## Development priorities

1. User-testable prototype over perfect architecture.
2. Small, safe iterations.
3. Clear mobile UX.
4. Realistic Russian and English capture examples.
5. Empty states for new users.
6. Export/import/reset controls for testing.
7. Later: backend, auth, database, real AI extraction.

## Do not build yet unless explicitly requested

- payment system
- subscription billing
- complex auth
- agency/team mode as production feature
- WhatsApp/Telegram/email integrations
- calendar sync
- real file/image parsing
- heavy analytics
- dark cyber dashboard redesign

## Before coding

First summarize:

1. What the product currently does
2. What the current task is
3. Which files you will touch
4. What should not change
5. Risks or assumptions

Do not code until the plan is clear.

## After coding

Always provide:

1. Files changed
2. What was implemented
3. Commands run
4. What works
5. What is broken or uncertain
6. Next recommended task

Also update:

- docs/01_CURRENT_STATE.md
- a new handoff file in /handoffs/
