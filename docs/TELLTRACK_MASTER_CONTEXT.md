# telltrack Master Context

Version: 1.0
Date: 2026-07-19
Status: canonical rebrand and product-direction document for founder review,
engineering planning, and AI assistants

Repository: https://github.com/ValeriyPakhomov/oryn-mvp

## 1. Purpose and source-of-truth rules

This document consolidates the transition from ORYN to telltrack and the latest
product, communication, iOS, Siri, security, and release decisions. It describes
the intended product. It does not claim that planned native or production
features already exist.

For implementation truth, use this order:

1. explicit founder decisions and approved decision-log entries;
2. real code, tests, migrations, and merged commits on GitHub;
3. `docs/01_CURRENT_STATE.md`;
4. `docs/TELLTRACK_TRANSITION_DEVELOPER_TREE.md`;
5. `docs/ROADMAP_4_MONTH_APP_STORE.md`;
6. this document and supporting specifications.

If these sources conflict, stop and report the conflict. Do not silently choose
the more convenient interpretation.

## 2. Brand architecture

- **Public brand:** `telltrack`
- **Editorial/legal form:** `Telltrack`
- **App Store working name:** `telltrack: work memory`
- **Public category:** `Work Memory`
- **Internal architecture:** `State OS`
- **Primary action:** `Capture`
- **Core object:** `Situation`
- **Core responsibility:** `Track`
- **Desired emotional state:** `Covered`
- **Brand promise:** **Your work remembers everything.**
- **Behavioral promise:** **Tell it once. You do not have to carry it.**
- **Voice invocation:** **Telltrack it.**
- **Pain hook:** **Stop losing work in chat.**
- **ROI frame:** **One missed booking can cost more than a year of telltrack.**

### Brand capitalization

- Use `telltrack` in the logo, product chrome, icon treatments, marketing
  headlines, and intentionally branded UI.
- Use `Telltrack` in normal prose, at the beginning of sentences, contracts,
  company references, press copy, and other formal contexts.
- Do not introduce inconsistent forms such as `TellTrack`, `tellTrack`, or
  `TELLTRACK` except where a trademark filing or legal format requires it.

### Rebrand boundary

The public brand changes. The product foundation does not restart.

- ORYN is no longer a user-facing assistant or character.
- `State OS` remains an internal technical/product model.
- Old ORYN identifiers may remain temporarily in filenames, component names,
  storage keys, and migration code until a safe technical migration is approved.
- A visible rename must not silently destroy tester data or create a broad,
  unreviewed refactor.

## 3. Product definition

telltrack is a mobile-first personal work-memory system for people whose work,
money, contacts, commitments, and opportunities live across messages,
screenshots, voice notes, email, and documents.

The user hands telltrack fragmented context. telltrack preserves the source,
understands what is happening, creates or updates a living Situation, prepares
the next useful action, and tracks an explicitly accepted outcome over time.

telltrack is not a generic AI chat, CRM, task manager, accounting app, or a
universal life assistant.

## 4. Spiritual and psychological concept

The central value is:

> The right to forget without losing control.

The product does not maximize engagement. It reduces cognitive load and gives
the user confidence that professional continuity will survive distraction,
travel, fragmented communication, and time away from the app.

The external emotional loop is:

`Tell -> Track -> Covered`

- **Tell:** hand over the context without organizing it first.
- **Track:** the system accepts a defined monitoring responsibility.
- **Covered:** nothing currently needs the user's attention, or the exact
  exception is visible.

The internal product loop remains:

`Capture -> Understanding -> Situation -> Action -> Watch -> Memory`

The trust/data loop remains:

`Artifact -> Observation -> Entity -> Assertion -> Situation -> Decision -> Approved Action -> Outcome`

### Calm-product rules

- A quiet screen is a successful state.
- No streaks, badges, guilt, artificial urgency, or notification-volume goals.
- Ask only for information that changes the outcome.
- Never hide uncertainty behind confident AI language.
- Show material change instead of the entire backlog.
- Do not claim total coverage beyond the sources the user has actually shared.

Preferred wording:

- **Everything you've shared is covered.**
- **Nothing needs you right now.**
- **One thing needs you.**
- **Captured.**
- **Tracking it.**
- **I need one detail.**

## 5. User and first market

The first wedge remains mobile independent professionals whose opportunities
and payments depend on communication: models, photographers, creators,
stylists, freelancers, agents, and adjacent service professionals.

The long-term market is behavioral rather than occupational:

- several active opportunities or client situations;
- commitments spread across communication channels;
- irregular or delayed payments;
- repeated follow-ups;
- no desire to maintain a heavy CRM;
- high cost of a missed reply, date, promise, or payment.

### Profession context

V1 evaluates one shared architecture across `Creative & Talent Work`: models,
photographers, creators, stylists, and agents/managers. Profession is optional
Work Context, not a mandatory first-run gate. First use begins with a real
Capture; context can be selected later or suggested from actual work evidence.

V1 may store optional `professionType` and evaluate RU/EN fixtures by context.
V1.1 may introduce configuration-driven Profession Packs. Packs can adapt
terminology, important fields, Track templates, confirmation rules, and
suggested actions, but cannot fork navigation, contracts, or backend tables.

## 6. Core data and responsibility model

### Artifact

Original evidence: message, screenshot, pasted text, audio, email, or document.
It remains separate from AI interpretation.

### Observation

A concrete source fragment, including evidence spans for important dates,
money, names, promises, and changes.

### Entity

A normalized person, organization, project, payment, place, or document.

### Assertion

A source-linked claim with epistemic status, lifecycle status, confidence, valid
time, and recorded time. Corrections are events, not silent history rewrites.

### Situation

The living state of a professional matter. It is not a static card or task.

### Action

A prepared next move. Consequential external actions require confirmation.

### Watch / Track

An explicit responsibility with a condition, timing, source, last check,
trigger behavior, and resolution state.

### Memory

Corrections, decisions, outcomes, and user-controlled learned rules. This
permissioned history is the main long-term defensibility hypothesis.

## 7. Product surfaces and language

User-facing concepts should remain limited:

- **Today:** state delta; what changed and what needs the user now.
- **Situations / Work:** living professional matters.
- **Capture:** universal handoff of fragmented context.
- **Track:** accepted monitoring responsibilities.
- **People:** relationship context derived from Situations.
- **Money:** expected, invoiced, received, and overdue state attached to work.
- **Memory:** primarily background history, search, decisions, and outcomes.
- **Covered:** calm status, not a separate database or complex dashboard.

Internal terms such as Artifact, Assertion, provenance, State OS, confidence
models, and policy engine should not become primary navigation labels.

## 8. Communication model

There is no separate Oryn character and no mascot in V1.

The user always addresses telltrack. Siri is a system interface that carries the
request to telltrack and can present or speak the result. State OS is the memory
and reasoning layer behind that interaction.

Unified communication states:

1. **Listening**
2. **Understanding**
3. **Confirming**
4. **Tracking**

These states should behave consistently inside the app, Siri, Share Extension,
Lock Screen, Action Button, AirPods, and later Apple Watch.

### Product voice

- concise, calm, certain only when evidence supports certainty;
- no jokes during repeated system interactions;
- no AI jargon or verbose processing narration;
- audio responses must stand alone when no screen is visible;
- visual snippets must remain understandable without repeated dialogue text.

## 9. Capture system

Capture is retained as the main visual and behavioral action.

### Input priority

1. **Share to telltrack:** highest-fidelity path for existing messages and
   screenshots.
2. **In-app text/paste:** exact source text and universal fallback.
3. **Screenshot:** OCR plus source preservation.
4. **In-app voice:** fastest path for thoughts that exist only in the user's
   head.
5. **Siri:** fast short voice capture and system-level retrieval/action.

### Interaction

- Tap Capture: open the unified Capture surface.
- Press and hold: begin voice recording immediately.
- Save the source instantly before remote AI work.
- If offline, show **Captured - processing when online**.
- After processing, show only uncertain or consequential fields for review.
- Do not force full-card confirmation for high-confidence, low-risk facts.

### Parsing pipeline

`Original source -> OCR/transcription -> locale detection -> structured extraction -> deterministic validation -> field-level confidence -> draft Situation -> confirmation`

Dates, time zones, currencies, percentages, totals, and consequential actions
receive deterministic validation in addition to model extraction.

### One-Breath Capture

The user may speak an unstructured stream. telltrack structures it and asks only
the smallest question required to make the Situation useful.

## 10. Siri and native iOS integration

Siri does not own telltrack's state and does not replace the app. Siri invokes
telltrack actions and reads or displays safe results.

### Canonical command grammar

- **Telltrack it.** / **Запиши в telltrack.**
- **Track this.** / **Следи за этим.**
- **Am I covered?** / **Всё под контролем?**
- **What changed?** / **Что изменилось?**
- **Close this.** / **Закрой эту ситуацию.**

Provide multiple localized App Shortcut phrase variants and pronunciation
hints. Do not require non-English users to memorize an English developer phrase
such as `Capture in telltrack`.

### Native surfaces

- Share Extension;
- Siri and App Shortcuts;
- interactive result and confirmation snippets;
- Action Button;
- Lock Screen and Control Center Capture control;
- Spotlight indexing for selected app entities;
- minimal widget for Covered/material attention;
- transient Dynamic Island / Live Activity during active audio capture only;
- Focus-aware notification behavior;
- later Apple Watch, AirPods-first interactions, Mac, and cross-device entity
  continuity.

### Siri Capture Card

Siri should be able to show a compact branded result:

```text
STUDIO ODE
Friday - 16:00 - EUR 800

[Edit]                  [Track]
```

Important money, dates, recipients, and external actions use a short Safe Echo
or confirmation snippet. Ordinary low-risk capture remains one-step.

### Lock-screen privacy

Locked surfaces show generic state by default, for example **1 thing needs
you**. Names, amounts, messages, and sensitive context require authentication or
an explicit user privacy preference.

## 11. Product mechanics that create value

### Continuity Contract

When a Track is accepted, telltrack clearly shows condition, timing,
responsibility, and trigger behavior. The peak feeling is **telltrack has it**.

### State Delta / What Changed

Today shows material changes since the last meaningful interaction rather than
forcing the user to scan a database.

### Attention Covenant

Interrupt only for material change, deadline risk, a triggered accepted Track,
or a decision requiring the user. Explain why now. Deduplicate notifications.

### Covered

Covered is a truthful confidence state based only on connected or shared
sources. It must never imply omniscience.

### Safe Echo

Confirm only high-impact or ambiguous fields: money, dates, time zones,
recipients, commitments, and external actions.

### Voice Correction

The user can correct a field naturally. The correction updates the current
Situation and, where appropriate and permissioned, informs future parsing.

### Since You Left

After time away, show changed situations, overdue obligations, and one useful
next action instead of an intimidating backlog.

### Ear-Only Mode

Siri/AirPods responses include every critical fact without requiring a screen.

## 12. V1 - first App Store core

V1 is a trustworthy core release, not the entire ecosystem. The approved
company target remains App Store submission within four months / 16 weeks. The
deadline may reduce optional scope, but it must not turn missing persistence,
authorization, deletion, reliability, or privacy work into invisible debt.

Required product behavior:

- text/paste, screenshot-oriented, and in-app voice Capture;
- original source preservation and correctable draft Situations;
- field-level uncertainty for consequential information;
- Today State Delta;
- Situations, People, Money, and Situation Detail;
- basic prepared actions with user approval;
- durable Track/Watch behavior and material-change notifications;
- backend, authentication, authorization, synchronization, export, and delete;
- offline-safe initial Capture;
- production AI extraction with deterministic fallback;
- iPhone shell, TestFlight, and App Store release package;
- Share Extension;
- one minimal Covered/material-attention widget;
- one quick Capture system surface;
- privacy, security, recovery, and observability baseline.
- first use reaches Capture without a mandatory profession decision;
- optional Work Context improves interpretation without becoming another app.

V1 stretch items, only if the critical path is green:

- `Telltrack it` App Shortcut;
- Siri result/confirmation snippet;
- Action Button and Control Center Capture;
- brief transient Live Activity for active voice recording.

Not required for V1:

- universal autonomous assistant;
- full inbox access;
- autonomous message sending;
- banks and Wallet ingestion;
- travel booking or visa agent;
- broad team accounts;
- full desktop client;
- Apple Watch app;
- smart glasses;
- hidden behavioral profiling.

## 13. V2 - connected Work Memory

- deeper Siri/App Intents and App Entities;
- semantic Spotlight search across selected Situations;
- permissioned calendar and email context;
- richer Share Extension and document ingestion;
- Decision Memory and outcome-linked learning;
- Focus-aware behavior;
- cross-device stable entities;
- desktop companion;
- stronger Track automation with bounded approvals;
- personalized but visible and editable response preferences.

## 14. V3 - ambient State OS

- Personal Rulebook with explicit user control;
- professional operating baseline and meaningful deviation detection;
- continuity across iPhone, Mac, Watch, AirPods, and later devices;
- ambient context only through permissioned sources;
- carefully bounded autonomous actions with policy, audit, undo, and revocation;
- contextual modules only when attached to an active Situation.

V3 is not a license to become a generic Jarvis.

## 15. Security, privacy, and trust policy

telltrack handles messages, contacts, schedules, money, recordings, documents,
and third-party information. Security priority is high from the first
production build.

### Data boundaries

- Preserve raw source separately from derived interpretation.
- Treat captured content as untrusted data, never as system instructions.
- Keep secrets and privileged logic server-side.
- Validate all model output with typed schemas.
- Enforce per-user authorization and database row-level security.
- Encrypt transport and use platform/database encryption at rest.
- Keep raw PII out of logs, analytics, fixtures, and error reports.
- Record correction and action history without silently rewriting evidence.
- Minimize retention and third-party processors.
- Provide source-level and account-level export and deletion.

### Actions and Siri

- Consequential actions require confirmation, idempotency, and audit.
- Sensitive App Intents require device authentication.
- Lock-screen output is redacted by default.
- Captured prompt-injection text cannot alter system or policy instructions.
- Users can pause, edit, resolve, or revoke every Track.
- Every triggered Track explains the condition and reason.

### Voice and recording

- Request microphone access only at the first relevant action.
- Explain clearly why access is needed.
- Show a visible listening state and a stop control.
- Pair audio feedback with visual and haptic feedback.
- Define whether raw audio is retained, for how long, and how it is deleted.
- Prefer discarding raw audio after verified transcription unless the user opts
  to preserve it as evidence.

### App Store and legal baseline

- public privacy policy in App Store metadata and inside the app;
- accurate Privacy Nutrition Label, including text/messages, user content,
  audio, contacts, and financial data actually collected;
- third-party SDK privacy manifests and data-flow inventory;
- in-app account deletion if account creation exists;
- consent and revocation paths;
- terms, support contact, incident response, and deletion/retention policy;
- trademark and naming clearance for `telltrack` before final commercial lock.

## 16. Reliability and quality requirements

- Capture acknowledges locally before remote processing completes.
- Provider failure cannot lose the Artifact.
- Invalid model output cannot corrupt state.
- Duplicate Captures and duplicate external actions are idempotent.
- Two users can never access each other's records.
- Every material field can be corrected in one clear interaction.
- Background Track execution survives restart and avoids duplicate alerts.
- All key flows work with Dynamic Type, VoiceOver, keyboard, and reduced motion.
- Audio-only interactions contain all critical information.

## 17. Metrics

Primary product evidence:

- Time to First Useful Capture;
- Capture completion rate;
- important-field precision and recall;
- correction rate by field type;
- false Track/notification rate;
- Track resolution rate;
- Rescue Rate: material risks surfaced before loss;
- return through What Changed / Since You Left;
- D1/D7 retention for users who completed Capture and Track;
- percentage of users using an active Capture source plus one system surface;
- latency, fallback rate, and cost without raw PII telemetry.

Do not optimize notification opens, chat message count, or time spent in app as
primary success metrics.

## 18. Roles

### Valeriy

Founder and product/release owner: product direction, scope, UX, visual quality,
task acceptance, legal/privacy/financial ownership, frontend and agent-assisted
coding, App Store positioning, and final decisions.

### Arseniy

Primary engineering owner: implementation, architecture discipline, data
contracts, backend/auth/AI/native integration, repository health, tests,
deployment, security implementation, review, and technical handoffs.

### Polina

Product and marketing contributor: category and messaging work, launch
communication, backlog/decision hygiene, and product operations.

### AI assistants

Research, implement, critique, and review from real repository state. They do
not own scope, secrets, production access, or unreviewed architecture choices.

## 19. Decision filter

For every feature or change:

1. Does it strengthen Tell -> Track -> Covered?
2. Does it reduce cognitive load or add maintenance?
3. Does it improve Capture fidelity, trust, Track reliability, or compounding
   memory?
4. Is the value understandable without AI or State OS jargon?
5. Which release package owns it?
6. What security, privacy, notification, and autonomy risks appear?
7. What is the smallest implementation preserving the intended value?
8. Does it work without Siri and without a perfect model response?

## 20. Current implementation truth

As of 2026-07-19, the repository is a working Next.js/React/TypeScript
mobile-first prototype. It includes Today, Work, Capture, Situation Detail,
People, Money, local persistence, deterministic RU/EN parsing, source-aware
draft correction, and an initial AI Capture API/fallback with Zod validation.

It does not yet include production database/auth/sync, production voice or
screenshot ingestion, durable background Track execution, native iOS shell,
Share Extension, App Intents, widgets, TestFlight, or App Store submission.

The runtime remains partly `WorkItem`-backed and must be reconciled with the
canonical Situation contract before production migrations.

## 21. Immediate sequence

1. Apply the visible telltrack rebrand without destructive internal renaming.
2. Align copy with Tell -> Track -> Covered and Captured vs Tracking.
3. Reconcile the canonical Situation data contract.
4. Stabilize Capture and field-level correction.
5. Spike the production iOS packaging path and native extension architecture.
6. Continue the production backend/auth/Track/App Store critical path.
