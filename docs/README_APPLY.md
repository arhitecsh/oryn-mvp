# GitHub documentation update package

3. Add `docs/TELLTRACK_MASTER_CONTEXT_ADDENDUM_2026-07-21.md` from this package as the approved clarification to the current master context.
The ChatGPT GitHub integration had read access but returned HTTP 403 for branch,
issue, and file creation. No repository write was performed.

## Add in one documentation PR

1. Add `docs/LOCAL_FIRST_CAPTURE.md` from this package.
2. Add `docs/PRODUCT_EVOLUTION_V2_V4.md` from this package.
3. Add the updated master context as `docs/TELLTRACK_MASTER_CONTEXT.md` after
   applying the simplifications below.
4. Update `docs/ROADMAP_4_MONTH_APP_STORE.md`:
   - state local-first Capture as a release invariant;
   - add durable local source save, resumable processing, and idempotent sync to
     the critical path;
   - keep `docs/01_CURRENT_STATE.md` unchanged until code is merged;
   - replace the post-V1 release packages with the V2, V3, and V4 definitions in
     `PRODUCT_EVOLUTION_V2_V4.md`.

## Simplify the master context

Replace the heavy V1 data chain with:

- Source / Artifact;
- Situation;
- Track;
- Event;
- Person;
- MoneyEntry.

Keep source reference, confidence, and fact/inference state as field metadata
where sufficient. Do not require separate Observation, Entity, Assertion,
Commitment, Decision, Approved Action, and Outcome tables before real product
usage proves that need.

Use these terms only as principles, not user-facing product labels:

- Verified Work Memory = source-linked, correctable memory;
- Commitment Engine = reliable Track behavior;
- Correction Flywheel = learning from corrections;
- State OS = internal long-term architecture;
- Rescue Rate = metric.

## Suggested commit

`docs: define local-first Capture and V2-V4 direction`

## Suggested PR acceptance

- no planned feature is described as implemented;
- V1 scope does not gain a new module;
- local-first means safe preservation and useful fallback, not identical AI
  quality on every device;
- no persistence framework is selected before the native packaging spike;
- V2, V3, and V4 have distinct goals, boundaries, and success conditions;
- all changes reinforce Tell -> Track -> Covered.
