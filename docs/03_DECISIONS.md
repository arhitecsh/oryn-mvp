# Product Decisions

## Decision 001 — ORYN is not starting as a generic life OS

ORYN should start as a focused creative-work assistant.

Reason:

A generic life OS is too broad and competes directly with large AI platforms.

A creative-work assistant has a clearer pain:

- missed bookings
- scattered messages
- unpaid work
- usage uncertainty
- follow-up chaos

---

## Decision 002 — Preserve the current mobile-first soft premium direction

The current visual direction should stay soft, calm, premium, and mobile-first.

Reason:

The target user is creative. A heavy black dashboard or accounting tool will feel wrong.

Preserve:

- pastel fills
- rounded controls
- minimal first-screen density
- black Record button
- soft cards

---

## Decision 003 — Capture is the core action

The main behavior is not chat.

The user should quickly capture a work message and receive a structured job card.

Reason:

Manual CRM entry is too much friction.

Capture must feel faster than writing things into Notes or a spreadsheet.

---

## Decision 004 — Radar and Money must stay separate

Radar is for urgency and work risk.

Money is for balance, goals, unpaid, expected, and progress.

Reason:

Putting everything on the first screen makes the app feel noisy and finance-heavy.

---

## Decision 005 — Backend comes after prototype validation

Do not rush Supabase/auth/database before validating that users understand and want the workflow.

Reason:

The current bottleneck is product clarity and usage habit, not backend infrastructure.

---

## Decision 006 — First validation audience

Start with 5-10 models, creators, photographers, stylists, or freelancers.

Ask them to paste a real-ish booking/work message and observe behavior.

Reason:

The highest-risk question is whether users understand and trust the capture-to-card workflow.

---

## Decision 007 — App Store only after B15

Date: 2026-07-17. Author: Valeriy.

V1 scope is the development tree B1–B15 (docs/V1_DEVELOPMENT_TREE.md): closed web/TestFlight version, fully built and user-tested.

App Store preparation (native shell, push notifications, submission) starts only after B15 is completed and tested. The "4 months to App Store" target from the master context is reinterpreted as "4 months to tested closed V1"; App Store submission is a separate phase after it.

Reason:

The B1–B15 tree sums to 10–16 weeks without native shell, push infrastructure, or App Store review. Shipping an unreliable extraction product to the App Store is a bigger risk than shipping later.
