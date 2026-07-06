# Oryn Update Log Template

Use this after every Oryn update.

---

## Version / Date

Example: `Oryn MVP 0.1.4 / 2026-07-04`

---

## What Changed

- Change 1
- Change 2
- Change 3

---

## Why It Changed

Explain the user problem or product reason.

Example:

The Money screen was too passive. Users needed a direct way to record balance, set a goal, and see progress without interpreting multiple finance stats.

---

## Files Changed

- `components/screens.tsx`
- `components/oryn-prototype.tsx`
- `components/app-shell.tsx`

---

## User-Facing Impact

Explain what the user can now do or understand faster.

Example:

Users can now enter a balance, enter a goal, and instantly see how much remains.

---

## Technical Impact

Explain any implementation changes.

Example:

Money state now supports manual updates through local state. No backend or persistence was added.

---

## Risk

Low / Medium / High

Explain possible issues.

Example:

Low. Values are local only and reset on refresh.

---

## How To Test

- Open Money tab
- Edit Balance
- Edit Goal
- Tap Save
- Confirm progress bar updates
- Confirm remaining amount updates
- Open Capture
- Confirm capture still opens

---

## Next Recommended Update

One focused next step.

Example:

Persist balance and goal to localStorage so user-entered prototype data survives refresh.

---

# Example Latest Update

## Version / Date

Oryn MVP 0.1 balance-and-goals update / 2026-07-04

## What Changed

- Added manual Balance input.
- Added manual Goal input.
- Added goal progress bar.
- Added remaining-to-goal text.
- Simplified Money screen by removing secondary finance clutter.
- Changed the global Capture button to a black circular button with a small dot inside.

## Why It Changed

The Money screen needed to become simpler and more useful. A creative should immediately understand: how much they have, what their goal is, and how far they are from it.

## Files Changed

- `components/screens.tsx`
- `components/oryn-prototype.tsx`
- `components/app-shell.tsx`

## User-Facing Impact

Users can now record their current balance, set a goal, and see progress visually.

## Technical Impact

The update uses local React state only. No backend, auth, database, or real finance integration was added.

## Risk

Low.

Current limitation: balance and goal are not persisted after refresh.

## How To Test

- Open Money.
- Change Balance.
- Change Goal.
- Tap Save.
- Confirm the progress bar and remaining amount update.
- Tap the floating Capture button.
- Confirm the Capture sheet opens.

## Next Recommended Update

Add localStorage persistence for balance and goal so prototype input survives refresh.
