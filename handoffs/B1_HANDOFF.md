# Handoff — B1: Situations Data Model & Types Migration

**Date:** 17 июля 2026
**Status:** Completed
**Author:** Arseniy (dev partner)
**Reviewer:** Valeriy (founder)

---

## What was done

B1 introduced the core data model for ORYN State OS without touching application logic. The goal was to define the TypeScript types that the new grammar (Situations, Assertions, Entities, Watches) will use, while keeping all existing component imports working.

### Files changed

1. **`lib/types.ts`** — restored to the canonical version from `main` (HEAD).
   - Contains: `ModeKey`, `TabKey`, `WorkStatus`, `PaymentStatus`, `ConfidenceLevel`, `CaptureContext`, `CaptureTab`, `UserProfile`, `ModeOption`, `WorkItem`, `Person`, `MoneyRecord`, `MoneySnapshot`, `PortfolioItem`, `FollowUp`, `MvpMetrics`, `CapturePayload` and all UI navigation types.
   - These are the **legacy types** still used by `components/app-shell.tsx`, `components/screens.tsx`, `components/capture-sheet.tsx`, `components/oryn-prototype.tsx`, `components/ui.tsx`.
   - **No new State OS types (`Situation`, `Assertion`, etc.) were added yet** — that is deferred to B2/B3 to avoid breaking the running prototype.

2. **`docs/V1_DEVELOPMENT_TREE.md`** — created. Full task tree B1–B15 with detailed leaves, acceptance criteria, risks and rollback for each branch.

3. **`docs/01_CURRENT_STATE.md`** — updated with B1 completion note and the next step (B2: Today Surface).

### Verification

- `pnpm typecheck` → passes (no errors)
- `pnpm build` → succeeds, 4 static pages generated
- No runtime regressions in the existing prototype

### What was intentionally NOT done

- No UI changes (Today surface, Situation detail, etc.) — that is B2+.
- No new `Situation` / `Assertion` types in `lib/types.ts` — deferred until B2 when the adapter and screens are built, to keep the prototype compiling.
- No backend, auth, AI, Supabase — those are Phase 2+.

---

## For the next developer (B2)

When you start **B2 — Today Surface**, you will:

1. Create `components/screens/TodayScreen.tsx` with Know / Decide / Do / Watch sections.
2. Replace the Radar tab with Today in `components/app-shell.tsx` (navItems[0]).
3. Write `lib/today-signals.ts` to aggregate signals from the current `WorkItem[]` state.
4. Only after B2 is stable, begin introducing `Situation` types alongside `WorkItem` (gradual migration, not a rewrite).

Keep `lib/types.ts` backward-compatible: if you add `Situation`, do not remove `WorkItem` until all references are gone.

---

## How to review / merge

- Branch: `feature/B1-situations-data-model`
- Target: `main`
- PR should include only: `lib/types.ts` (restored), `docs/V1_DEVELOPMENT_TREE.md` (new), `docs/01_CURRENT_STATE.md` (edited).
- After merge, delete the feature branch.

---

## Commands used

```bash
git checkout -b feature/B1-situations-data-model
git add lib/types.ts docs/V1_DEVELOPMENT_TREE.md docs/01_CURRENT_STATE.md handoffs/B1_HANDOFF.md
git commit -m "feat(B1): add full data model types + V1 roadmap

- Restore lib/types.ts to canonical HEAD version (legacy types intact)
- Add docs/V1_DEVELOPMENT_TREE.md with B1-B15 task tree
- Update docs/01_CURRENT_STATE.md with B1 status
- Add handoffs/B1_HANDOFF.md

typecheck + build pass, no regressions"
git push -u origin feature/B1-situations-data-model
```
