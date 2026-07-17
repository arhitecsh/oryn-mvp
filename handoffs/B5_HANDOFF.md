# Handoff — B5: People <-> Situation Link

Date: 2026-07-17
Status: Completed (pending review)
Author: Claude (per V1_DEVELOPMENT_TREE.md B5)
Branch: `feature/B5-people-link` from `main` after B4 merge (b49ae7b)

## What was done (leaves B5.1–B5.5)

- B5.1: `Person` gains optional `situationIds`, `lastSituationAt`, `totalMoneyExpected`, `totalMoneyReceived` in `lib/types.ts`.
- B5.2: mock people already reference situations via `WorkItem.personId`; the link is computed from that, so no manual mock wiring can drift.
- B5.3: PeopleScreen list shows a situation count per contact; person detail now shows Situations count, Expected / Received money, and a list of the person's situations (WorkCards) that open the Situation detail.
- B5.4: Situation detail -> tap person -> People detail (from B4) and People detail -> tap situation -> Situation detail are both wired.
- B5.5: `lib/people-utils.ts` `derivePeople()` derives the link + money from the current situations; `oryn-prototype` memoizes `derivedPeople` from `people + workItems + moneyRecords`, so creating / editing / deleting a Situation updates linked people automatically.

## Design note

Situations (WorkItems) are the source of truth; people are derived. Links use string IDs only (per the tree's risk note about cyclic type deps). This avoids stale `situationIds` after a situation changes.

## Verification

- `pnpm build` (next build) — **pass**.
- `pnpm typecheck` — **pass**.
- `pnpm test:parser` — **pass**.
- `pnpm test:signals` — **pass**.
- `pnpm test:people` — **pass** (new: derivePerson links only the person's situations and sums expected vs received money correctly).

**Not verified:** interactive mobile hand-QA (sandbox browser can't reach the dev server). Please click People -> person -> situation and the reverse on a phone viewport before merge.

## Rollback

Revert the B5 commit; `lib/people-utils.ts` and the `Person` optional fields can stay harmlessly if needed.

## Next task per tree

B6 — Money Layer <-> Situation Link.
