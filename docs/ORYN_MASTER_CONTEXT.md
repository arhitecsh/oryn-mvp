# ORYN Master Context (Historical)

> **Note:** The separate file `TELLTRACK_MASTER_CONTEXT_ADDENDUM_2026-07-21.md` contains newer brand-context decisions. Where that addendum conflicts with this file, the addendum takes precedence.

Version: 2.0
Date: 2026-07-18
Status: superseded for naming and current product direction by
`TELLTRACK_MASTER_CONTEXT.md`; retained for historical rationale

Do not use this document to restore ORYN as the public brand. For current
direction, read `03_DECISIONS.md`, `TELLTRACK_MASTER_CONTEXT.md`, and
`TELLTRACK_TRANSITION_DEVELOPER_TREE.md` first.

## 1. How to use this context

This file explains enduring direction. It does not override the real code or
claim that planned features are implemented.

Conflict order:

1. explicit founder decisions in `03_DECISIONS.md`;
2. real code, migrations, tests, and merged commits for implementation truth;
3. `01_CURRENT_STATE.md` for the current operational summary;
4. `ROADMAP_4_MONTH_APP_STORE.md` for release timing;
5. `V1_DEVELOPMENT_TREE.md` for engineering breakdown;
6. this file and the remaining supporting docs.

Any assistant must inspect the current repository before acting. If the sources
conflict, report and repair the conflict rather than choosing silently.

## 2. Product

ORYN is a mobile-first personal work-state system for people whose work, money,
contacts, commitments, and opportunities live across messages, screenshots,
voice notes, email, and documents.

ORYN preserves incoming evidence, builds living Situations, prepares useful
actions, carries approved Watches, and develops a private professional memory.

- **Brand:** ORYN
- **Internal product model:** ORYN State OS
- **Primary category hypothesis:** Professional Continuity
- **Reserve category hypothesis:** Situation Intelligence
- **Brand promise:** **Your work remembers everything.**
- **Pain hook:** **Stop losing work in chat.**
- **ROI frame:** **One missed booking can cost more than a year of ORYN.**

State OS explains the architecture. Professional Continuity explains what the
user buys: the ability to stop carrying every open loop in working memory
without losing control or professional momentum.

## 3. User and problem

The first wedge is mobile independent professionals whose opportunities and
payments depend on communication: models, photographers, creators, stylists,
freelancers, and adjacent service professionals.

The long-term market is defined by behavior, not profession: several active
opportunities, irregular money, repeated follow-ups, fragmented channels, and no
desire to maintain a heavy CRM.

The job is not "organize my tasks." It is:

> Maintain the continuity of my professional situations so I can focus on the
> work without losing a promise, decision, relationship, or payment.

## 4. Core system

User loop:

`Capture -> Understanding -> Situation -> Action -> Watch -> Memory`

Trust/data loop:

`Artifact -> Observation -> Entity -> Assertion -> Situation -> Decision -> Approved Action -> Outcome`

- **Artifact:** original source and evidence.
- **Observation:** concrete source fragment.
- **Entity:** normalized person, organization, payment, place, or project.
- **Assertion:** source-linked claim with epistemic and lifecycle status.
- **Situation:** living professional state, not a static task card.
- **Decision:** what the user chose and, when available, why.
- **Action:** a prepared or approved next step.
- **Watch:** an explicit monitoring responsibility.
- **Outcome:** what actually happened.
- **Memory:** corrections, decisions, outcomes, and user-controlled learned rules.

Long-term compounding hypothesis:

`source -> interpretation -> correction -> decision -> outcome -> learned rule`

This permissioned chain, not generic message storage, is the potential moat.

## 5. Product psychology

ORYN should create relief and professional strength, not engagement addiction.

### Continuity Contract

When the user assigns a Watch, ORYN shows condition, timing, responsibility, and
trigger behavior. The emotional peak is: **"ORYN has it."**

### State Delta

Today shows what materially changed since the last meaningful interaction, not
the entire database. A quiet state is success.

### Attention Covenant

Interrupt only for material change, deadline risk, an approved Watch, or a
decision requiring the user. Explain why now.

### Epistemic trust

Facts, inferences, recommendations, and user decisions look and behave
differently. Important claims expose source and correction.

### Decision Memory

Later, ORYN retrieves what the user decided, the context, and the outcome. This
supports judgment, not merely recall.

### Personal Rulebook and Operating Baseline

Later packages may derive visible, editable preferences and detect meaningful
deviation from normal professional patterns. ORYN must never hide or
irreversibly impose learned rules.

No streaks, badges, guilt, artificial urgency, or notification volume targets.

## 6. Product surfaces

- **Today:** Know / Decide / Do / Watch as a State Delta.
- **Work:** living Situations and current outcomes.
- **Capture:** fastest input, not a generic chat home.
- **Situation Detail:** state, change, decision/action, Watches, people, money,
  evidence, and history.
- **People:** relationship continuity derived from shared Situations.
- **Money:** expected/invoiced/received/overdue state attached to work.
- **Memory:** mostly background history, search, decisions, outcomes, and rules.

## 7. Difference from Big Tech

Siri, ChatGPT, Claude, and other horizontal AI systems will make generic search,
memory, summarization, and cross-app commands increasingly standard.

ORYN must not compete on voice chat or one-off extraction. Its specialized
territory is durable professional state, provenance, corrections, decisions,
outcomes, personal operating patterns, and bounded responsibility over time.

Siri can become a system interface to ORYN through App Intents and App Entities.
ORYN remains the specialized state and judgment layer.

## 8. Release packages

### V1 - App Store core, four-month target

- reliable Capture and correctable Situations;
- Today, Work, People, Money, Situation Detail;
- backend/auth/RLS/sync/export/delete;
- production AI extraction and safe fallback;
- durable Watches and material-change notifications;
- minimal widget and iOS shell;
- security/privacy baseline, TestFlight, and App Store submission.

### V2 - Connected Professional Continuity

- deeper Siri/App Intents and system indexing;
- calendar/email and richer Share flows;
- Decision Memory and stronger outcome-linked learning;
- desktop companion and stronger Watch automation.

### V3 - Ambient Professional Intelligence

- Personal Rulebook and Operating Baseline;
- multi-surface continuity across phone, desktop, Watch, and later devices;
- carefully bounded autonomous actions;
- broader contextual modules only when attached to active Situations.

## 9. Security and trust

ORYN handles messages, names, schedules, money, and third-party information.

Required:

- secrets and privileged logic stay server-side;
- RLS and server authorization for every user-owned record;
- captured content is untrusted data, never instructions;
- AI output is typed and schema-validated;
- high-impact actions require approval and idempotency;
- no raw PII in logs, analytics, fixtures, or error reports;
- raw evidence and interpretation remain separate;
- correction/action history is auditable;
- users can export and delete source and derived data;
- permissions use least privilege and can be revoked.

## 10. Roles

### Valeriy

Founder and product/release owner: vision, scope, UX, visual quality, flows,
task acceptance, legal/privacy/financial ownership, frontend/vibe coding, App
Store positioning and final decisions.

### Arseniy

Primary engineering owner: implementation, architecture discipline, types,
backend/auth/AI/native integration, build and test health, deployment, security
implementation, code review, and handoffs.

### Polina

Product/marketing contributor as she joins: category and messaging development,
backlog/decision hygiene, launch communication, and product operations.

### AI assistants

Research, implement, critique, and review. They must inspect the repository,
state uncertainty, avoid destructive changes, and never change founder decisions
or claim completion without verification.

## 11. Decision filter

For each meaningful proposal:

1. Does it strengthen Professional Continuity and the core loop?
2. Does it remove cognitive load or create maintenance?
3. Does it improve trust, action quality, Watch reliability, or compounding
   memory?
4. Is the value understandable without AI jargon?
5. Can it fit V1, or is it explicitly a V2/V3 hypothesis?
6. What security, autonomy, and notification risks appear?
7. What is the smallest implementation preserving the intended value?

Do not repeat generic scope warnings instead of answering the strategic question.

## 12. Current operational truth

Read `01_CURRENT_STATE.md`. As of this version, Today, Capture, Situation Detail,
People, Money, and an initial AI Capture layer exist on `main`, but the runtime
data contract remains partly legacy and production infrastructure/native release
work is not complete.

The immediate engineering need is to reconcile the actual data contract and
verify the merged flows before production schema migration. This reconciliation
is timeboxed and does not alter the four-month App Store decision.

## 13. Canonical links

- Decisions: `docs/03_DECISIONS.md`
- Current state: `docs/01_CURRENT_STATE.md`
- Four-month roadmap: `docs/ROADMAP_4_MONTH_APP_STORE.md`
- Engineering tree: `docs/V1_DEVELOPMENT_TREE.md`
- Data model: `docs/05_DATA_MODEL.md`
- UI: `docs/06_UI_SPEC.md`
- AI: `docs/07_AI_LOGIC.md`
- Research: `docs/research/ORYN_VALUE_UNIQUENESS_PSYCHOLOGY_2026.md`
