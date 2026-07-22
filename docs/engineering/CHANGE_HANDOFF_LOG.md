# Change Handoff Log

Compact, append-only context for the next human or coding agent. Newest entries
go first. Keep each entry under twelve lines; detailed decisions belong in
`docs/03_DECISIONS.md`.

Every agent must prepend an entry after tracked implementation, contract,
configuration, migration, or meaningful documentation changes. A final answer
or PR description is not a substitute for this repository-local handoff.

## 2026-07-22 - reconcile pre-backend branch with latest main

- Outcome: merge the latest T1/B3/AI Capture work from `main` without restoring
  mandatory profession onboarding or the superseded post-B15 App Store delay.
- Runtime: kept Capture-first first use, current telltrack storage keys with a
  legacy ORYN fallback, source-linked Capture, and current Today/Situation UI.
- Docs: retained the four-month App Store V1 decision and removed the duplicate
  contradictory Decision 007 introduced by the incoming history.
- Verification: typecheck, all pre-backend smoke tests, production build, merge
  marker scan, contradiction scan, and diff check pass.
- Remaining risk: external AI provider and canonical backend persistence remain
  intentionally unimplemented.
- Next: merge this reconciliation PR, then begin auth/schema/RLS vertical slice.

## 2026-07-22 - mandatory agent orientation protocol

- Outcome: make context-map reading and compact handoff writing mandatory for
  every coding agent and delegated subagent.
- Runtime/data changes: none.
- Docs: protocol surfaced in `AGENTS.md`, `CLAUDE.md`, `README.md`, this log,
  the repository map, and the pull request template.
- Verification: documentation links and git diff checked.
- Remaining risk: compliance is procedural; reviewers must keep the PR
  checklist honest.
- Next: use the protocol for the backend auth/schema/RLS vertical slice.

## 2026-07-22 - telltrack pre-backend readiness

- Outcome: remove the profession gate and establish a neutral Capture-first
  path before production persistence.
- Runtime: visible telltrack brand; optional Work Context; empty Capture guard;
  canonical State OS contracts, Zod boundaries, legacy adapter, source-linked
  draft Assertions, duplicate and Track-transition helpers.
- Docs: profession strategy, V1.1 profession packs, freemium hypotheses,
  pre-backend plan, and V1 data contract added.
- Verification: typecheck, all pre-backend smoke tests, and production build
  pass. RU/EN Capture and 393x852 / 430x932 mobile flows were checked with no
  final console errors.
- Remaining risk: local runtime still writes legacy WorkItem state; backend must
  write canonical source-linked records.
- Next: publish the scoped PR, then begin the auth/schema/RLS vertical slice.

## Entry template

### YYYY-MM-DD - outcome

- Outcome:
- Runtime/data changes:
- Docs/decisions:
- Verification:
- Remaining risk:
- Next:
