# Handoff - B1 Roadmap and Documentation Setup

Date: 2026-07-17
Status: Merged documentation setup via PR #1
Author: Arseniy (dev partner)

## What merged

- `docs/V1_DEVELOPMENT_TREE.md` - the V1 task tree for B1-B15, including scope, acceptance criteria, risks, and rollback notes.
- `docs/01_CURRENT_STATE.md` - project state documentation, corrected in the follow-up docs PR.
- this handoff - a record of the actual scope of PR #1.

## What did not merge

PR #1 did not implement the full B1 Situation data-model migration described in the Development Tree.

- `Situation`, `Assertion`, `Entity`, `Observation`, and `Watch` were not introduced as the canonical app model.
- mock data was not migrated to a Situation-first structure.
- legacy `WorkItem`, `Person`, and `MoneyRecord` flows were kept intact.

This was intentional: an early attempt at a broad type migration conflicted with the running prototype. The branch was corrected to documentation-only work rather than claiming code completion.

## Current implementation boundary

B2 and B3 are already merged after the initial roadmap work.

- B2 adds the Today surface.
- B3 adds an editable Capture draft, text Artifacts, confidence, corrections, and duplicate prevention.
- B3 still creates legacy work cards; it is not the complete Situation migration.

## Next developer guidance

Treat the Development Tree as the source of truth for task order and acceptance criteria. Before or within B4, establish the smallest compatible Situation model required for the detail screen. Do not remove legacy types until their consumers have a tested migration path.

## Verification

PR #1 changed documentation only. The main app build, typecheck, and parser smoke tests were verified separately for the merged B3 implementation.
