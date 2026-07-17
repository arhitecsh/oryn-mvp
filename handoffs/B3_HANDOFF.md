# Handoff — B3: Capture → Draft Situation Adapter

Date: 2026-07-17
Status: Completed (pending review)
Author: Claude (per V1_DEVELOPMENT_TREE.md B3), base: main 8179cf7 + uncommitted capture-quality WIP snapshot

## What was done

- B3.1–B3.2: `lib/capture-adapter.ts` with `parseCaptureToDraftSituation()` wrapping the existing local parser; `DraftSituation`, `DraftField`, `Artifact`, `AssertionKind` types in `lib/types.ts`; `WorkItem.artifactId` link.
- B3.3: CaptureSheet preview shows client, type, date, time, rate, confidence badge (High/Medium/Low), source snippet with channel.
- B3.4: inline correction of all five fields; edited fields become kind `user_confirmed` ("Corrected" chip); missing fields highlighted.
- B3.5: Confirm builds the card from the corrected draft (`applyDraftCorrections`), recomputes missing fields, net, payment status.
- B3.6: every successful capture stores an `Artifact` (raw text, channel, context, timestamp) in state + localStorage; card links to it via `artifactId`.
- B3.7: duplicate prevention extended: existing snippet+client+gross+type key OR same client + same date.
- B3.8: money context and Ask tab keep the old flow; "Edit text" returns to input, Cancel closes.

## Acceptance check (from tree)

- "Beymen option tomorrow 11:30, 420/day" → draft with client=Beymen, date=Tomorrow, money≈420, confidence high — works via existing parser.
- Date editable in preview → saved corrected; `cardsCorrected` metric increments.
- Same text twice → opens existing card, no duplicate.
- Draft saved as work card, appears in Board/Today (Situations list proper is B4).

## Verification

- `pnpm build` — pass (static export, no errors)
- `pnpm typecheck` — pass
- `pnpm test:parser` — pass

Not verified: manual mobile QA in browser — please check the capture flow on phone viewport before merge.

## Commits in branch

1. `chore: snapshot uncommitted capture quality work (sessions 01-03)` — Valeriy's local WIP (parser RU/EN, CaptureResult flow, smoke test) committed as base to avoid conflicts.
2. `feat(B3): capture produces editable draft situation with artifact + corrections`

## Risks / notes

- Parser remains heuristic; adapter is designed so B11 (AI endpoint) can replace `parseCaptureToDraftSituation` internals without touching the UI.
- `Artifact` currently text-only, matching tree scope (screenshot decision = open question Q2 in ORYN_MASTER_CONTEXT.md).
- Rollback: revert the B3 commit; snapshot commit can stay.

## Next task per tree

B4 — Situation Detail Screen.
