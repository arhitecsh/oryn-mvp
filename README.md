# telltrack

> **Coding agents:** before exploring the repository, follow the mandatory
> protocol in [`AGENTS.md`](AGENTS.md). Start with the
> [`Repository Context Map`](docs/engineering/REPO_CONTEXT_MAP.md) and latest
> [`Change Handoff`](docs/engineering/CHANGE_HANDOFF_LOG.md). After tracked
> changes, update the handoff before finishing.

telltrack is a mobile-first Work Memory system for people whose work, money,
relationships, commitments, and opportunities live across messages,
screenshots, voice notes, email, and documents.

telltrack turns unstructured work context into living Situations, proposes the next
useful action, watches important outcomes, and builds a private professional
memory over time.

## Product language

- **Brand:** telltrack
- **Editorial/legal form:** Telltrack
- **Internal product model:** State OS
- **Category hypothesis:** Work Memory
- **Brand promise:** **Your work remembers everything.**
- **Acquisition hook:** **Stop losing work in chat.**

`State OS` describes how the product works internally. `Work Memory` describes
the product publicly: the ability to stop carrying work in your head without
losing context or control.

## Core loop

`Capture -> Understanding -> Situation -> Action -> Watch -> Memory`

1. The user shares a message, screenshot, note, or voice input.
2. telltrack preserves the source and separates observed facts from interpretation.
3. telltrack creates or updates a living Situation.
4. telltrack proposes the smallest useful next action.
5. With user approval, telltrack accepts responsibility for tracking the outcome.
6. Decisions, corrections, and outcomes improve the user's professional memory.

## Core surfaces

- **Today** - a calm State Delta: what changed, what needs a decision, what can
  be done, and what telltrack is already tracking.
- **Work** - living Situations rather than static task cards.
- **Capture** - the primary input action, not a generic chatbot.
- **People** - relationship context derived from Situations.
- **Money** - expected, invoiced, received, and overdue money connected to work.
- **Memory** - source-linked history, decisions, corrections, and outcomes. It
  should mostly work in the background rather than become another busy tab.

## Current implementation

The repository currently contains a mobile-first Next.js prototype with Today,
Work, Capture, Situation Detail, People, Money, local persistence, deterministic
parsing, and an initial AI Capture implementation. The code is still partly
`WorkItem`-backed and does not yet have production auth, database, sync, or iOS
distribution.

Current stack:

- Next.js, React, TypeScript, Tailwind CSS
- local mock data and localStorage
- local parser with an initial AI Capture endpoint and fallback

Read [docs/01_CURRENT_STATE.md](docs/01_CURRENT_STATE.md) before relying on a
feature or branch name.

## Release target

The founder-approved target is an App Store V1 within four months. V1, V2, and
V3 are release packages, not reasons to postpone launch.

V1 includes the reliable core loop, backend/auth, AI extraction, security and
privacy baseline, notifications, a minimal useful widget, iOS packaging,
TestFlight, and App Store submission. Later packages deepen connectivity and
ambient behavior without weakening the core.

See [docs/V1_DEVELOPMENT_TREE.md](docs/V1_DEVELOPMENT_TREE.md) for engineering
order and acceptance criteria.

## Non-negotiable principles

- Calm technology: earn attention; do not manufacture engagement.
- Preserve the raw source and show why telltrack believes something.
- Facts, inferences, recommendations, and user decisions are distinct.
- High-impact external actions require explicit approval.
- A Watch is a responsibility contract, not a decorative reminder.
- Prefer State Delta over dashboard density.
- Build compounding value through corrections, decisions, outcomes, and learned
  personal rules.
- Keep GitHub documentation and the real code synchronized.

## Project docs

Fast entry point:

- `AGENTS.md` or `CLAUDE.md`;
- `docs/engineering/REPO_CONTEXT_MAP.md`;
- `docs/engineering/CHANGE_HANDOFF_LOG.md`;
- `docs/01_CURRENT_STATE.md`;
- only the task-specific files named by the context map.

The master context, development trees, research, strategy, and backlog remain
available for deeper product or architecture work. They do not need to be read
for every narrow code change.

## Run and verify

```bash
pnpm install
pnpm dev
pnpm build
pnpm typecheck
```
