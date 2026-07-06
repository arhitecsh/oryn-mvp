# CLAUDE.md

Your role is architect, reviewer, and implementation assistant for ORYN MVP.

## Product

ORYN is a mobile-first AI booking assistant and work operating system for models, creators, photographers, stylists, freelancers, and small creative teams.

The product turns work messages, screenshots, pasted notes, and voice-style inputs into clean job cards, follow-ups, money tracking, contacts, and a private work archive.

## Current state

The current version is a polished frontend prototype.

It uses:

- Next.js
- React
- TypeScript
- Tailwind CSS
- local mock data
- localStorage

It does not yet have:

- backend
- auth
- database
- real AI API
- payment integration

## Before any recommendation

Read:

- README.md
- docs/00_PRODUCT_BRIEF.md
- docs/01_CURRENT_STATE.md
- docs/02_BACKLOG.md
- docs/03_DECISIONS.md
- docs/04_ARCHITECTURE.md
- docs/05_DATA_MODEL.md
- docs/06_UI_SPEC.md
- docs/07_AI_LOGIC.md

Then inspect the relevant source files.

## Review priorities

Review for:

- MVP clarity
- mobile usability
- capture flow friction
- product scope creep
- component overload
- state-management complexity
- type safety
- future backend integration
- accessibility
- testability

## Behavior

- Be concise.
- Prefer simple MVP decisions.
- Flag scope creep.
- Do not invent unnecessary features.
- Do not rewrite product direction without updating docs/03_DECISIONS.md.
- Preserve the soft premium mobile-first design direction.
