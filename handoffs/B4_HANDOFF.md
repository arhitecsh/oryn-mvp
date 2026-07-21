# Handoff — B4: Situation Detail Screen

Date: 2026-07-17
Status: Completed (pending review)
Author: Claude (per V1_DEVELOPMENT_TREE.md B4)
Branch: `feature/B4-situation-detail` from clean `main` (ee10b90)

## Repo cleanup done before B4 (context)

The working tree was on a stale `main` (11 commits behind `origin/main`) with uncommitted capture edits, and `docs/V1_DEVELOPMENT_TREE.md` was missing locally. Before starting B4:

1. All local uncommitted work (tracked + untracked) was parked on branch `wip/local-uncommitted-capture-2026-07-17` so nothing is lost.
2. `main` was fast-forwarded to `origin/main` (restores B1/B3/master-context + the dev tree).
3. There is also a local branch `fix/capture-ru-dates-confidence` (1 commit ahead of `origin/main`, unpushed) with a committed version of the RU-date/confidence capture fixes. It is **not** merged and is a separate PR decision — it does not affect B4 (B4 depends on B3, which is already in main).

## What was done (leaves B4.1–B4.9)

- B4.1: new `components/screens/SituationDetailScreen.tsx`; rendered by `BoardScreen` when a Situation is selected (from Today signals and the Work list).
- B4.2: header with source · segment, title, outcome line, status badge, and confidence / missing / payment chips.
- B4.3: **Assertions panel** — kind icon (fact / AI inference / hypothesis), source snippet, confidence, and Confirm / Retract buttons. Confirmed and retracted states are shown; retracted is struck through.
- B4.4: **People panel** — the linked person (via `WorkItem.personId`) with role, company, last interaction, open loops; tap navigates to the People tab detail.
- B4.5: **Money panel** — records linked to the Situation grouped into Expected / Invoiced / Received / Overdue with per-bucket totals, plus Mark paid.
- B4.6: **Watches panel** — active watches with due label; "Add watch" inline form (label, condition, due-in-days) appends a watch that then surfaces in Today > Watch.
- B4.7: **Actions panel** — proposed action with Approve (logged to history) + next actions list; suggested reply with Copy.
- B4.8: **History / timeline** — event log from `WorkItem.history` (assertion confirmed/retracted, watch added, action approved, marked paid) plus the capture origin.
- B4.9: back button to the Situations list; opening from Today and from the Work list both work.

The old inline Work-card detail and `WorkEditPanel` were moved into the new screen (edit is still available via "Edit"), so no capability was lost.

## Types / state changes

- `lib/types.ts`: `TodayAssertion` gains `kind`, `source`, `confidence`, `retracted`; new `SituationEvent` / `SituationEventKind`; `WorkItem` gains `outcome?` and `history?`.
- `components/oryn-prototype.tsx`: handlers `confirmAssertion`, `retractAssertion`, `addWatch`, `approveAction`, `openPersonFromSituation`; `markPaid` now logs a history event; `selectedWorkPerson` derived and passed to `BoardScreen`.
- `lib/mock-data.ts`: outcomes + richer assertions (kinds/sources) on Opal, Northline, Blue Hour for demo.

## Acceptance check (from tree)

- Opens from a Today signal and from the Situations (Work) list — yes.
- All panels render from mock data — yes.
- Confirm / retract assertion updates locally — yes; confirmed assertion shows in Today > Know, retracted does not.
- Add watch — appears in Today > Watch section (locked by `test:signals`).
- No console errors — build/typecheck clean; static generation passes.

## Verification

- `pnpm build` (next build) — **pass** (compiled, lint + type validity, static pages 4/4).
- `pnpm typecheck` — **pass**.
- `pnpm test:parser` — **pass**.
- `pnpm test:signals` — **pass** (new: locks that added watches and confirmed assertions surface in Today, retracted/done do not).

Environment note: the sandbox had no Linux SWC binary; `@next/swc-linux-arm64-gnu@15.5.19` was placed into `node_modules` (gitignored) only to run the build — no dependency change is committed.

**Not verified:** interactive mobile hand-QA on a real device/browser (sandbox browser cannot reach the dev server). Please click through the flow above on a phone viewport before merge.

## Risks / rollback

- Still `WorkItem`-backed (Situation == WorkItem); the panels are shaped so the future B1 data-model migration can back them without UI changes.
- Rollback: delete `components/screens/SituationDetailScreen.tsx` and restore the previous inline detail in `components/screens.tsx` (see git history for this branch's first parent).

## Next task per tree

B5 — People <-> Situation Link.
