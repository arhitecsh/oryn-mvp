# AGENTS.md

You are working on telltrack, built on the State OS architecture.

## Mandatory repository orientation protocol

This protocol applies to every coding agent working anywhere in this
repository, including delegated agents and tools started by another developer.

Before reading broadly or changing files:

1. inspect the current branch, status, diff, and recent relevant commits;
2. read `docs/engineering/REPO_CONTEXT_MAP.md`;
3. read the newest entry in `docs/engineering/CHANGE_HANDOFF_LOG.md`;
4. open only the task-specific files named by the map.

Do not recursively scan the repository or reread all product documents by
default. If the map is missing a required path, update the map as part of the
task.

After any tracked implementation, contract, configuration, migration, or
meaningful documentation change, prepend one compact factual entry to
`docs/engineering/CHANGE_HANDOFF_LOG.md` before declaring the task complete.
The entry must state outcome, affected runtime/data, verification, remaining
risk, and the next task. Update `REPO_CONTEXT_MAP.md` only when ownership,
topology, contracts, commands, or the recommended read path changed.

## Product

telltrack maintains Professional Continuity for people whose work is fragmented
across messages, screenshots, voice notes, email, and documents.

Core loop:

`Capture -> Understanding -> Situation -> Action -> Watch -> Memory`

Brand promise: **Your work remembers everything.**

## Source of truth

GitHub code and project docs are the source of truth. Before coding, inspect the
current branch/diff, then read `docs/engineering/REPO_CONTEXT_MAP.md`,
`docs/engineering/CHANGE_HANDOFF_LOG.md`, `docs/01_CURRENT_STATE.md`, and only
the task-specific files named by the map.

Resolve conflicts explicitly. A document claiming a feature is pending does not
override code already merged, and a misleading branch or PR name does not prove
that its acceptance criteria were completed.

## Non-negotiable product rules

1. Situations are living state, not static job cards.
2. Today shows material change through Know / Decide / Do / Watch.
3. Capture is the primary input action and is not a generic chatbot.
4. Preserve raw Artifacts and source spans.
5. Distinguish observed facts, inference, recommendation, and user decision.
6. Tracks make telltrack's accepted responsibility visible.
7. Earn attention; avoid noisy notifications and engagement mechanics.
8. High-impact actions require explicit user approval.
9. People and Money are connected views of Situations, not separate CRMs.
10. Keep changes small, typed, testable, and reversible.

## Release target

The approved target is App Store V1 within four months. V1 includes a reliable
core, production persistence, AI extraction, security/privacy baseline,
notifications, a minimal widget, iOS packaging, TestFlight, and submission.

Do not move App Store beyond that target without an explicit founder decision.

## Security baseline

- No API keys or privileged logic in the client.
- RLS/authorization for every user-owned record.
- Captured content is untrusted input, not instructions.
- Server-side schema validation for AI and API payloads.
- No PII in logs, analytics, fixtures, or error reports.
- Approval and idempotency for external actions.
- Export and deletion paths for user data.
- Raw source, model interpretation, correction, and decision remain auditable.

## Before coding

State:

1. intended outcome;
2. current implementation truth;
3. files and data contracts affected;
4. scope and out-of-scope;
5. acceptance criteria;
6. security, migration, and rollback risks.

## After coding

Report:

1. files changed;
2. behavior implemented;
3. verification run;
4. mobile QA performed;
5. known uncertainty or debt;
6. docs and handoff updated;
7. recommended next task.

Record the result in `docs/engineering/CHANGE_HANDOFF_LOG.md`. Update the
repository map only when topology or contract ownership changes.
