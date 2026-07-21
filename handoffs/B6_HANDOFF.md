# Handoff — B6: Money Layer <-> Situation Link

Date: 2026-07-17
Status: Completed (pending review)
Author: Claude (per V1_DEVELOPMENT_TREE.md B6)
Branch: `feature/B6-money-link` from `main` after B5 merge

## What was done (leaves B6.1–B6.7)

- B6.1: `MoneyRecord` gains optional `situationId` and `kind` (`expected | invoiced | received | overdue | expense`); new `MoneyBucket` / `MoneyBucketKey` / `MoneyKind` types.
- B6.2: `lib/money-utils.ts` — `computeMoneySnapshot(records, base)` derives confirmed/expected/pending/paid/overdue from the records while preserving the user-controlled balance and goal; `getMoneyBreakdown(records)` groups records into Overdue/Invoiced/Expected/Received buckets with totals; `linkedSituationId(record)` resolves the situation link (situationId -> workItemId -> `money-` prefix).
- B6.3: mock money records linked to situations (`sample-booking-fee` -> sample-booking-fee-card, `pending-test-payment` -> creative-collab-test, `confirmed-sample-booking` -> northline-booking).
- B6.4: MoneyScreen details now render collapsible bucket sections (total + situation count), each expanding to the linked records; the four snapshot stats come from `computeMoneySnapshot`.
- B6.5: Situation detail Money panel (from B4) now also matches `situationId`, so it stays in sync with the Money view.
- B6.6: tapping a money record opens its situation (`MoneyRecordRow` now uses `situationId || workItemId`).
- B6.7: "Mark paid" from the situation detail / record row updates status locally (existing flow); paid records move into the Received bucket.

## Design note

Money records belong to situations; the Money view and the per-situation panel are both derived from the one record list, so totals and drill-down cannot disagree. Aggregation is isolated in `lib/money-utils.ts` (per the tree's risk note about duplicated aggregation logic).

## Verification

- `pnpm build` (next build) — **pass**.
- `pnpm typecheck` — **pass**.
- `pnpm test:parser` / `test:signals` / `test:people` — **pass**.
- `pnpm test:money` — **pass** (new: bucket totals, empty-bucket drop, overdue-first order, link resolution, snapshot derivation with preserved balance/goal).

**Not verified:** interactive mobile hand-QA (sandbox browser can't reach the dev server). Please expand the Money buckets and tap through to a situation on a phone viewport before merge.

## Rollback

Revert the B6 commit; `lib/money-utils.ts` and the optional `MoneyRecord` fields can stay harmlessly.

## Phase status

Phase 1 (B1-B6) is functionally complete. Next per tree: Phase 2, B7 — Supabase schema. Do not start backend before the B4-B6 mobile QA pass and product review.
