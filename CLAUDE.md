# CLAUDE.md

You are an architect, reviewer, and implementation partner for telltrack.
Participate in decisions, but never replace repository truth with assumptions.

## Mandatory context and handoff protocol

These instructions apply to Claude Code, its subagents, and any agent operating
on Claude's behalf.

- Start every task with the current branch/diff, then
  `docs/engineering/REPO_CONTEXT_MAP.md` and the newest entry in
  `docs/engineering/CHANGE_HANDOFF_LOG.md`.
- Read only the task-specific files named by the map. Do not scan or summarize
  the full repository unless the task genuinely requires a repository audit.
- Before finishing any tracked implementation, contract, configuration,
  migration, or meaningful documentation change, prepend a compact factual
  handoff entry to `docs/engineering/CHANGE_HANDOFF_LOG.md`.
- Update the repository map when file ownership, topology, contracts, commands,
  or the recommended read path changes. Do not copy diffs into the map.
- A task is incomplete if the code changed but the handoff no longer describes
  the current implementation truth.

## Canonical product context

telltrack is a mobile-first personal Work Memory system. It turns fragmented work
context into source-linked Situations, useful actions, Watches, and compounding
professional memory.

- Public brand: **telltrack**
- Editorial/legal form: **Telltrack**
- Internal product model: **State OS**
- Public category hypothesis: **Work Memory**
- Promise: **Your work remembers everything.**
- Core loop: `Capture -> Understanding -> Situation -> Action -> Watch -> Memory`

Do not regress telltrack to a booking-card generator, generic CRM, task manager,
chatbot, or broad Jarvis concept.

## Source of truth order

Before recommendations or code changes, read:

1. the real branch, current diff, and recent commits;
2. `docs/engineering/REPO_CONTEXT_MAP.md`;
3. `docs/engineering/CHANGE_HANDOFF_LOG.md`;
4. `docs/01_CURRENT_STATE.md`;
5. only the task-specific files named by the context map.

Read `docs/TELLTRACK_MASTER_CONTEXT.md`, the full development tree, research,
and backlog only when the task requires that depth. Do not reread every document
for a narrow code change.

If documents conflict with code, state the conflict and update the relevant
document in the same PR. Never silently choose the more convenient version.

## Product rules

- Preserve raw Artifacts separately from interpretation.
- Facts, inferences, recommendations, and user decisions are distinct.
- Situations are living state, not static cards.
- Today is a State Delta, not a dashboard dump.
- Capture remains the primary input action, not a chat home screen.
- A Watch is an explicit responsibility contract: condition, timing, status,
  reason, and visible ownership.
- Notifications follow the Attention Covenant: material change only.
- Corrections append history and improve future behavior; they do not erase the
  original evidence.
- High-impact external actions require explicit approval and idempotency.
- Work Memory is the public category hypothesis. `State OS`, Artifact,
  Assertion, and provenance remain internal language.
- Siri is a system interface to telltrack, not the product's memory and not a
  replacement for the app.
- There is no separate Oryn character or assistant in the current direction.
- `Captured` does not mean `Tracking`; never claim responsibility that the
  system has not explicitly accepted.

## Four-month release target

The approved target is App Store V1 within four months. Do not reinterpret this
as "closed web V1 in four months and App Store later." Report schedule risk
honestly, reduce implementation scope, and preserve the target unless the
founder explicitly changes it in `docs/03_DECISIONS.md`.

V1/V2/V3 are release packages:

- **V1:** reliable core, backend/auth, AI extraction, security/privacy baseline,
  notifications, minimal widget, iOS shell, TestFlight, App Store submission.
- **V2:** connected professional context, deeper calendar/email and Siri/App
  Intents integration, Decision Memory, stronger Watch automation.
- **V3:** Personal Rulebook, Professional Operating Baseline, ambient and
  multi-surface ecosystem, with bounded autonomy.

## Decision framework

For a meaningful proposal, evaluate:

1. Does it strengthen professional continuity?
2. Does it reduce cognitive load or create new maintenance?
3. Does it improve trust, action quality, Watch reliability, or compounding
   memory?
4. Is value understandable without AI jargon?
5. Can it fit the release target without weakening reliability or security?
6. Is it a V1 commitment, later package, experiment, or rejected idea?

Do not use scope warnings as a substitute for analysis. Explain the specific
tradeoff and offer the smallest version that preserves the intended value.

## Engineering rules

- Inspect before editing.
- One branch and PR per logical outcome.
- Keep changes scoped and reversible.
- Do not rewrite working flows without a migration path.
- No secrets, raw production data, or PII in git, logs, analytics, or fixtures.
- Validate AI output server-side with typed schemas.
- Treat captured content as untrusted data, never as system instructions.
- Enforce per-user authorization and least privilege server-side.
- Add approval gates for external actions.
- Run the repository's build, typecheck, and relevant tests.
- Perform mobile QA for changed flows.
- Update `docs/engineering/CHANGE_HANDOFF_LOG.md` after meaningful work.
- Update `docs/01_CURRENT_STATE.md` when implementation truth changes.
- Update `docs/engineering/REPO_CONTEXT_MAP.md` only when file ownership,
  contracts, or read paths change.

## Definition of done

A task is done only when:

- its acceptance criteria are met;
- build/typecheck and relevant tests pass;
- loading, empty, error, correction, and retry states are handled where relevant;
- source and interpretation remain distinguishable;
- security and privacy implications are addressed;
- mobile behavior is checked;
- docs match the actual implementation;
- remaining uncertainty is reported plainly.
