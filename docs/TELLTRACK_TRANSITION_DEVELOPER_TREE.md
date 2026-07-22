# telltrack Transition Developer Tree

Version: 1.1
Date: 2026-07-22
Purpose: practical migration plan from the current ORYN prototype to the
telltrack product direction without rebuilding working functionality

Repository: https://github.com/ValeriyPakhomov/oryn-mvp

## Current gate status

- T0 source/decision sync: complete on the current pre-backend branch.
- T1 visible brand and non-blocking first use: complete for the primary runtime
  journey; internal identifiers remain intentionally legacy.
- T2 communication grammar: partially implemented; production loading/offline
  states remain.
- T3 Capture trust UI: source, editable fields, assertions, request validation,
  duplicate prevention, and safe deterministic fallback are present; real file,
  microphone, offline queue, Undo, and provider integration remain.
- T4 canonical contract reconciliation: pre-backend contract, Zod schemas,
  adapter, duplicate helper, and Track lifecycle tests complete. Runtime writes
  legacy WorkItem state until the first backend vertical slice.
- Next approved engineering block: B7A/B8A/B9A in
  `docs/engineering/PRE_BACKEND_AND_PHASE_2_PLAN.md`.

## 1. Executive engineering verdict

Do not rewrite the application from zero.

The State OS core, Today, Capture draft flow, Situation Detail, People/Money
links, deterministic parser, AI endpoint/fallback, and existing tests remain
useful. The immediate transition is a controlled product-language and UI-state
migration followed by the already-required data-contract and production work.

Estimated effort:

- visible rename and metadata: **0.5-1.5 engineering days**;
- rebrand plus coherent Tell -> Track -> Covered communication: **2-4 days**;
- Capture listening/understanding/confirming/tracking prototype: **2-5 days**;
- native Siri/Share/Action Button proof: **1-3 weeks after selecting and creating
  the native shell**;
- trustworthy production App Store V1: still requires backend/auth/data
  reconciliation/native/security work and is not achieved by renaming alone.

## 2. Baseline verified on 2026-07-19

- `pnpm typecheck`: pass
- `pnpm build`: pass
- parser smoke test: pass
- Today signal smoke test: pass
- People link smoke test: pass
- Money link smoke test: pass

Current strengths:

- Next.js 15, React 19, TypeScript, Tailwind;
- Today State Delta behavior;
- Work/Situation Detail navigation;
- Capture to editable draft with source and corrections;
- local Artifact persistence and tester modes;
- People and Money linkage;
- deterministic RU/EN parser;
- initial AI Capture API and Zod validation.

Current blockers to production:

- runtime remains partly `WorkItem`-backed;
- no production database, auth, RLS, sync, export, or deletion;
- no production voice, screenshot, or file ingestion;
- no background Track execution or push notifications;
- no native iOS project, Share Extension, App Intents, widget, or TestFlight;
- no final privacy/legal/App Store package.

## 3. Migration principles

1. Rebrand visible behavior first; rename internal code only when it removes real
   confusion.
2. Do not rename localStorage keys without an explicit migration. Current keys
   contain `oryn` and preserve tester data.
3. Do not mass-rename `OrynPrototype` or files while data-contract work is in
   progress. Rename later in a dedicated mechanical PR.
4. Every branch is small, reviewable, buildable, and reversible.
5. No native integration before a packaging spike proves the architecture.
6. GitHub and verified code remain implementation truth.

## 4. Branch T0 - snapshot and decision sync

Estimate: 0.5 day

### Tasks

- Pull and verify the latest `main`.
- Confirm PR #8 is present and checks are green.
- Run build, typecheck, and all smoke tests.
- Add this master context and transition tree to the source-of-truth index.
- Record the founder decision: public brand `telltrack`, internal architecture
  `State OS`, category `Work Memory`.
- Record capitalization rules.
- Record that profession context is optional and cannot block first Capture.
- Freeze unrelated UI experiments during the migration.

### Acceptance criteria

- baseline commands pass;
- no uncommitted unrelated code is included;
- current-state document matches real code;
- one approved migration issue/epic owns T1-T6.

## 5. Branch T1 - visible brand migration

Estimate: 0.5-1.5 days

### User-facing replacements

- `Oryn` -> `telltrack` in brand chrome and intentionally branded UI;
- `ORYN has it` -> `telltrack has it` or `Tracking it`;
- `Ask Oryn` -> remove from primary Capture or rename to `Ask telltrack` only
  where a real question flow exists;
- metadata title -> `telltrack` prototype wording;
- onboarding and empty states -> telltrack language;
- accessibility labels and loading labels -> telltrack.
- remove the mandatory profession-selection stage;
- make the primary landing action open a real Capture;
- keep profession configuration as optional `Work context` inside the app;
- use a neutral default instead of silently treating every user as a model.

### Likely files

- `app/layout.tsx`
- `components/app-shell.tsx`
- `components/screens.tsx`
- `components/screens/TodayScreen.tsx`
- `components/screens/SituationDetailScreen.tsx`
- `components/capture-sheet.tsx`
- `components/ui.tsx`

### Do not rename yet

- `components/oryn-prototype.tsx` filename and exported symbol;
- `oryn-mvp` repository name;
- `oryn-prototype` package name;
- `oryn-mvp-state-v4` and clean-test storage keys;
- historical handoffs, PRs, fixtures, and archived research.

These identifiers are invisible or migration-sensitive. Rename them later with
tests and storage migration if the benefit is real.

### Acceptance criteria

- no visible old-brand copy in the primary user journey;
- logo/product chrome uses lowercase `telltrack`;
- editorial prose follows the `Telltrack` capitalization rule;
- existing data remains available;
- build, typecheck, and smoke tests pass;
- mobile screenshots show no mixed ORYN/telltrack state.
- a first-time user reaches Capture without choosing a profession;
- legacy saved modes still load safely.

## 6. Branch T2 - communication grammar

Estimate: 1-2 days

### Goal

Make the current prototype communicate the new product without introducing new
modules.

### Required state language

- `Captured`: source safely received.
- `Understanding`: extraction in progress.
- `Needs confirmation`: one or more consequential fields are uncertain.
- `Tracking`: an explicit Watch/Track is active.
- `Covered`: everything shared is currently handled.
- `Needs you`: a material decision or risk requires attention.
- `Closed`: outcome recorded and no active responsibility remains.

### Changes

- Separate Captured from Tracking in UI and copy.
- Replace generic AI-processing language with state language.
- Replace absolute coverage claims with truthful scoped wording.
- Introduce `Tell -> Track -> Covered` in onboarding and empty states without
  turning it into a tutorial page.
- Keep `State OS`, Artifact, Assertion, and provenance out of primary UI labels.
- Remove or demote generic chat behavior from Capture.

### Acceptance criteria

- five-second test users can explain Captured vs Tracking;
- no UI claims telltrack is watching when no Track exists;
- no generic assistant persona appears;
- all empty, loading, success, uncertain, offline, and error states have copy.

## 7. Branch T3 - Capture state machine and trust UI

Estimate: 2-5 days for prototype behavior

### Goal

Unify text, paste, screenshot placeholder, and voice placeholder around one
state machine.

### State machine

`idle -> listening/receiving -> captured_local -> understanding -> confirmation_required|ready -> saved -> tracking_optional`

### Tasks

- Extract Capture state from ad hoc component booleans.
- Save the raw Artifact before starting remote processing.
- Add offline queue status.
- Keep field-level confidence for date, money, person, obligation, and next
  action.
- Deterministically validate currency, amount, percentage, date, time zone, and
  recipient.
- Ask only about ambiguous or consequential fields.
- Add one-step correction and Undo for the most recent Capture.
- Preserve source spans or source snippets for important fields.
- Keep provider fallback behavior.

### Visual/motion contract

- Capture button shape remains the approved orb treatment.
- Press/hold may enter Listening only when real microphone recording exists.
- Motion, sound, and haptic states must have non-audio/non-motion equivalents.
- Reduced Motion disables decorative intake animation.
- No fake waveform or fake recording state in production.

### Acceptance criteria

- remote AI failure cannot lose the raw source;
- invalid AI output cannot write malformed state;
- money/date ambiguity is visible and correctable;
- duplicate confirmation does not create duplicate Situations;
- offline capture survives reload and resumes safely;
- screen-reader labels announce every state transition appropriately.

## 8. Branch T4 - canonical Situation contract reconciliation

Estimate: 2-4 days for audit and migration plan; implementation depends on gap

### Goal

Resolve the known mismatch between the `WorkItem` runtime and the canonical
State OS model before production database migrations.

### Tasks

- Map every `WorkItem` field to Situation, Assertion, Entity, Money, or
  presentation-only data.
- Decide the minimal V1 canonical interfaces.
- Put optional profession context at the profile/configuration boundary, not in
  separate profession tables.
- Align `lib/types.ts`, `lib/zod-schemas.ts`, AI response schemas, adapter,
  Today signals, Situation Detail, People, and Money.
- Preserve adapter boundaries during migration.
- Add schema-versioned local persistence and a migration for existing tester
  data.
- Define stable IDs suitable for future App Entities and cross-device sync.
- Update `05_DATA_MODEL.md`, `04_ARCHITECTURE.md`, and tests.

### Acceptance criteria

- one canonical V1 contract exists;
- AI, UI, persistence, and future database schema use compatible types;
- no `any` bridge or silent field loss;
- old local state migrates or fails safely with export/reset choice;
- user-facing behavior remains unchanged unless explicitly approved.

## 9. Branch T5 - iOS packaging spike

Estimate: 2-4 days, timeboxed

### Goal

Prove the path to TestFlight and native extensions before committing to a large
rewrite.

### Recommended hypothesis

Retain the existing web product surface while creating a minimal native iOS
shell and Swift extension layer. Evaluate Capacitor or an equivalent bridge, but
do not ship a thin remote-web wrapper as the final product without confirming
offline behavior, App Review suitability, navigation, and extension support.

### Spike must prove

- signed local iPhone build;
- primary Today/Capture flow renders correctly;
- safe-area, keyboard, deep-link, and offline behavior;
- native-to-web bridge can open Capture with a payload;
- Share Extension can pass text/image metadata into the app;
- App Intent can invoke a stub Capture action;
- secrets and API calls do not move into insecure client code;
- selected architecture supports widget and notification extensions.

### Decision gate

Choose one:

- **Hybrid shell + Swift extensions:** fastest reuse of current frontend;
- **Native SwiftUI client:** stronger native control but substantially larger
  rewrite and schedule impact.

For the current team and codebase, hybrid is the default V1 hypothesis. Native
SwiftUI is chosen only if the spike reveals a blocking limitation.

## 10. Branch T6 - first native communication surfaces

Estimate: 1-3 weeks after T5, depending on shell and backend readiness

### Priority order

1. Share Extension: text and screenshot handoff.
2. Quick Capture control for Lock Screen/Control Center/Action Button.
3. `Telltrack it` App Shortcut with localized phrase variants.
4. Siri result/confirmation snippet for one Capture result.
5. Minimal Covered/material-attention widget.
6. Transient Live Activity for real active voice recording, only if justified.

### Siri rules

- Siri is the interface; telltrack owns state.
- Do not require the phrase `Capture in telltrack`.
- Provide natural localized variants and pronunciation hints.
- Audio-only dialogue includes critical fields.
- Lock-screen results redact sensitive fields.
- Money, dates, recipients, commitments, and external actions use Safe Echo.
- Sensitive intents require authentication.

### Acceptance criteria

- shared text arrives unchanged and is linked to an Artifact;
- App Shortcut and in-app Capture produce the same draft schema;
- Siri does not claim success before source persistence succeeds;
- the user can edit or cancel uncertain results;
- no sensitive content appears while locked by default;
- all system surfaces deep-link to the correct Situation.

## 11. Production critical path after transition

The rebrand does not replace the existing production work:

1. canonical Situation contract;
2. backend/database migrations;
3. auth, authorization, and RLS;
4. server CRUD and synchronization;
5. export, deletion, and retention controls;
6. production AI evaluation and privacy-safe telemetry;
7. durable Track execution and notification deduplication;
8. native shell, signing, TestFlight, and App Store package;
9. security review and recovery testing.

Use `ROADMAP_4_MONTH_APP_STORE.md` for the full release sequence until the
founder explicitly replaces the 16-week decision with a separately scoped and
accepted release definition.

## 12. Security tree

### S1 - data inventory

- map every source, derived field, processor, store, log, and deletion path;
- classify messages, audio, contacts, money, and documents;
- decide raw-audio retention before implementing production voice.

### S2 - authentication and authorization

- server-side authorization for every record;
- RLS tests for cross-user isolation;
- session expiry and revoke behavior;
- no privileged secrets in frontend/native bundles.

### S3 - AI boundary

- captured text is untrusted;
- strict schema validation;
- prompt-injection tests;
- PII-redacted telemetry;
- provider timeout, retry, fallback, and deletion policy.

### S4 - actions and Tracks

- confirmation for consequential actions;
- idempotency keys;
- audit trail and Undo where feasible;
- Track condition, trigger reason, last check, and revocation.

### S5 - iOS privacy

- microphone purpose string and just-in-time permission;
- locked-device authentication policy;
- redacted notifications/widgets/snippets;
- privacy manifests for required SDKs;
- Privacy Nutrition Label and in-app privacy policy.

### S6 - user control

- export source and derived data;
- delete individual source/Situation;
- delete account and associated data;
- revoke integrations and Tracks;
- visible retention policy.

## 13. Test tree

### Automated

- typecheck and production build;
- parser fixtures for mixed RU/EN;
- schema-validation failure tests;
- Today/People/Money/Situation link tests;
- storage migration and offline queue tests;
- duplicate Capture and idempotency tests;
- RLS cross-user isolation tests;
- App Intent and deep-link tests once native.

### Golden Capture set

Maintain a versioned, anonymized set of realistic cases covering:

- dates, ranges, ambiguous relative dates, and time zones;
- currencies, percentages, day/hour rates, and commissions;
- names, brands, locations, and mixed languages;
- updates that change an existing Situation;
- prompt injection and malicious documents;
- missing information and conflicting sources.

Track precision/recall and correction rate per important field. Do not rely on a
single overall confidence score.

### Manual acceptance

- clean install -> first Capture -> corrected Situation -> Track -> Today;
- offline Capture -> reconnect -> processed result;
- Share Extension -> confirmation -> correct deep link;
- locked Siri/Control behavior;
- Dynamic Type, VoiceOver, reduced motion, and audio-only use;
- account deletion and export;
- provider outage and retry.

## 14. PR sequence recommended for the next several days

### PR T1 - brand and visible copy

Small mechanical/UX change. No data contract modifications.

### PR T2 - Capture/Track/Covered state copy

Introduce truthful state language and remove visible assistant ambiguity.

### PR T3 - data-contract gap report

Audit only first. Approve the minimal Situation contract before code migration.

### PR T4 - minimal contract reconciliation

Migrate one vertical slice: Capture -> draft Situation -> Today -> Situation
Detail. Preserve People/Money behavior.

### PR T5 - iOS shell spike

Separate experimental branch. No production architecture decision until the
acceptance gate is demonstrated.

## 15. Definition of done for every branch

- scope matches one approved outcome;
- no unrelated redesign or refactor;
- typecheck, build, and relevant tests pass;
- mobile flow tested at representative iPhone sizes;
- loading, empty, error, and offline states considered;
- accessibility labels and reduced-motion behavior considered;
- security/privacy impact documented;
- docs/current state updated when behavior changes;
- handoff includes changed files, verification, known risks, and next task;
- PR is reviewed before merge.

## 16. Explicit non-goals during transition

- no complete frontend rewrite;
- no separate Oryn assistant or mascot;
- no generic chat as the home screen;
- no mass rename of internal identifiers;
- no banks, travel booking, visa agent, or smart-glasses work;
- no autonomous external communication;
- no Siri-only product flow;
- no fake native feature or fake recording state;
- no expanded feature scope justified only by the rebrand.
