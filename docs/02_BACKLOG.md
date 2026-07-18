# ORYN Backlog

Last updated: 2026-07-18

This file records current priority and strategic product bets. Detailed
engineering leaves and acceptance criteria live in `V1_DEVELOPMENT_TREE.md`.

## Status legend

- **Done:** merged and verified against acceptance criteria
- **Implemented, verify:** code exists; completion still requires QA or contract
  reconciliation
- **Next:** next executable work
- **Later package:** intentional V2/V3 candidate, not a V1 commitment
- **Research:** strategic hypothesis requiring design or evidence

## Current execution status

| Area | Status | Notes |
|---|---|---|
| Today / Know-Decide-Do-Watch | Implemented, verify | Mobile QA and State Delta refinement remain |
| Capture -> draft Situation | Implemented, verify | Still adapts into a WorkItem-backed runtime |
| Situation Detail | Implemented, verify | Assertions, watches, actions, history exist locally |
| People <-> Situation | Implemented, verify | Derived links exist |
| Money <-> Situation | Implemented, verify | Drill-down and mark-paid exist locally |
| Canonical Situation data contract | Next | B1 acceptance is not fully reflected in `lib/types.ts` |
| AI Capture | Implemented, verify | Initial endpoint/fallback landed ahead of planned B11 order |
| Backend/auth/sync | Next | B7-B10 after data-contract reconciliation |
| Production AI quality loop | Next | Fixtures, privacy-safe observability, corrections, evaluation |
| iOS/TestFlight/App Store | V1 commitment | Must fit the four-month release target |

## V1 product commitments

### P1 - State Delta Today

**Outcome:** Today shows only material change, a required decision, an available
action, or an active Watch. It does not ask the user to scan a full dashboard.

**Acceptance direction:**

- each signal explains what changed and why it matters;
- total density remains bounded;
- an unchanged day can be quiet;
- the user can open the underlying Situation and source.

### P2 - Continuity Contract

**Outcome:** When a Watch is accepted, the user understands exactly what ORYN is
responsible for monitoring.

**Acceptance direction:**

- show condition, deadline, trigger, and status;
- acknowledge responsibility with calm copy such as "ORYN has it";
- show when the Watch last checked and why it returned;
- allow pause, edit, and resolve.

### P3 - Epistemic clarity

**Outcome:** The interface distinguishes source, observed fact, inference,
recommendation, and user decision.

**Acceptance direction:**

- no confidence percentage without plain-language meaning;
- source span available for important assertions;
- corrections append an event and preserve the original;
- uncertain high-impact values require confirmation.

### P4 - Attention Covenant

**Outcome:** Notifications are earned by material change, not by an engagement
schedule.

**Acceptance direction:**

- notify for deadline risk, changed terms, awaited response, or approved Watch;
- group non-urgent updates;
- explain why the notification appeared;
- allow user-level quietness preferences.

### P5 - App Store V1

**Outcome:** reliable iPhone release submitted within four months.

Includes core flow, production persistence/auth, AI extraction, security and
privacy baseline, notifications, minimal widget, iOS packaging, TestFlight,
launch materials, and submission.

## Compounding-value backlog

These ideas influence V1 data design but are not all V1 screens.

### V2 candidates

- **Decision Memory:** retrieve what the user decided, why, and what happened.
- **Outcome-linked corrections:** measure whether a correction improved future
  understanding.
- **Deeper Siri/App Intents:** Capture, Show Today, show active Watches, and open
  specific Situations through system surfaces.
- **Connected context:** permissioned calendar/email inputs tied to Situations.

### V3 candidates

- **Personal Rulebook:** explicit learned preferences with user visibility and
  control.
- **Professional Operating Baseline:** detect meaningful deviation from the
  user's normal rates, response patterns, payment delays, or workload.
- **Ambient multi-surface behavior:** desktop, Watch, and later compatible
  devices using the same Personal State Model.

## Research, not commitments

- Professional Continuity as the primary external category;
- Situation Intelligence as a reserve category;
- pricing framed as protection from lost work;
- founder-led cultural narrative: calm intelligence for people building careers
  and businesses.

## Rejected product behavior

- engagement streaks, badges, guilt, or artificial urgency;
- a generic AI-chat home screen;
- silent autonomous external actions;
- notifications without material change;
- separate modules that do not strengthen the core loop;
- treating a feature or PR title as complete without acceptance verification.
