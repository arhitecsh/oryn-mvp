# ORYN - Four-Month App Store Roadmap

Version: 1.0  
Date: 2026-07-18  
Target: submit a reliable ORYN V1 to the App Store within 16 weeks

## Release definition

V1 is the first public iPhone release, not a prototype milestone. It must deliver
one trustworthy loop:

`Capture -> Understanding -> Situation -> Action -> Watch -> Memory`

V1 includes:

- text and screenshot-oriented Capture with safe fallback;
- source-linked, correctable Situations;
- Today State Delta;
- People and Money linked to Situations;
- basic useful actions and durable Watches;
- auth, database, synchronization, export, and deletion;
- security/privacy baseline and observability without PII;
- push notifications for approved material Watches;
- a minimal useful widget and quick Capture entry;
- iOS shell, TestFlight, launch/legal materials, and App Store submission.

Voice, advanced Siri/App Intents, deep email/calendar connectivity, and stronger
automation may enter V1 only if the critical path is green. They must not delay
the reliable core or submission.

## Responsibilities

### Valeriy - founder, product, and release owner

- product direction, scope, and final decisions;
- UX, user flows, visual quality, and premium bar;
- task definition and acceptance review;
- frontend/vibe-coding contributions through agents;
- legal, privacy, financial, Apple-account, and commercial ownership;
- App Store positioning, screenshots, copy, pricing, and launch decision;
- final approval for product behavior and external actions.

### Arseniy - primary engineering owner

- main implementation and repository health;
- frontend architecture and TypeScript contracts;
- database, auth, API, AI integration, and background Watch execution;
- iOS packaging/native bridge with AI assistance where appropriate;
- security implementation, tests, CI, deployment, and technical handoffs;
- honest risk reporting and small reviewed PRs;
- no silent architecture or deadline reinterpretation.

### Shared responsibility

- weekly scope and release review;
- mobile QA and acceptance checks;
- security/threat-model review for every data or integration boundary;
- documentation and decision log updates;
- seeking focused senior review where failure cost exceeds current experience.

AI coding agents accelerate implementation and review. They do not own product
scope, secrets, production access, or unreviewed architecture decisions.

## 16-week execution

### Weeks 1-2 - Reconcile and stabilize the core

Outcomes:

- verify current main branch, build, typecheck, AI fallback, and mobile flows;
- reconcile `WorkItem` runtime with the canonical Situation contract;
- approve the minimal production data model and threat model;
- refine Today into State Delta and define the Continuity Contract UX;
- choose and prove the iOS packaging path with a tiny spike.

Exit gate:

- one canonical data contract;
- green core flows;
- schema and iOS path approved;
- no unresolved blocker hidden behind branch names.

### Weeks 3-6 - Production persistence and identity

Outcomes:

- Supabase/PostgreSQL schema, migrations, RLS, indexes;
- authentication and server-side authorization;
- API/data-access layer and migration away from localStorage as truth;
- export and account deletion;
- environment/secrets handling and basic backup/recovery procedure.

Exit gate:

- two users cannot access each other's data;
- refresh/relogin preserves state;
- core CRUD and deletion/export are verified;
- raw source remains separate from interpretation.

### Weeks 5-8 - Reliable AI Capture and correction

This track overlaps backend work after the schema stabilizes.

Outcomes:

- typed server AI extraction with deterministic fallback;
- source spans, epistemic status, plain-language uncertainty;
- RU/EN fixtures and quality evaluation;
- duplicate Situation handling;
- correction events and privacy-safe latency/cost/error telemetry;
- screenshot ingestion if reliable within the timebox.

Exit gate:

- invalid model output cannot corrupt state;
- high-impact uncertainty requires confirmation;
- provider failure has a usable recovery path;
- no raw PII in logs or analytics.

### Weeks 7-10 - Continuity behavior

Outcomes:

- durable Watches with condition, due time, status, last check, and trigger reason;
- background Watch execution;
- material-change-only notification policy;
- "ORYN has it" acceptance and visible responsibility;
- prepared actions with approval state;
- Today explains what changed and why it returned.

Exit gate:

- at least one end-to-end Watch survives restart and triggers correctly;
- duplicate notifications/actions are prevented;
- users can pause, edit, and resolve responsibility.

### Weeks 9-12 - iPhone product surface

Outcomes:

- production iOS shell and signed builds;
- push permission and delivery;
- minimal widget: next material item/active Watches plus quick Capture;
- Share/quick Capture entry where feasible;
- accessibility, safe areas, dynamic type, loading/error/offline behavior;
- minimal App Intents only if the critical path remains green.

Exit gate:

- installable TestFlight build;
- no web-only dead ends in the primary flow;
- widget and notifications are useful, quiet, and reliable.

### Weeks 13-14 - TestFlight, security, and release quality

Outcomes:

- closed TestFlight usage and blocker triage;
- permission, RLS, prompt-injection, deletion/export, and secrets review;
- crash/error monitoring, performance, retry, and recovery checks;
- privacy policy, terms, consent language, and support path;
- subscription/pricing implementation only at release-required depth.

Exit gate:

- no known critical security or data-loss issue;
- core journey works from clean install;
- blocker bugs closed and release checklist owned.

### Weeks 15-16 - App Store submission

Outcomes:

- final build, versioning, signing, metadata, screenshots, privacy labels;
- App Review notes and reviewer test account;
- submission and rapid response to review feedback;
- launch monitoring and rollback/hotfix plan.

Exit gate:

- App Store submission completed within the four-month window.

Approval timing is controlled by Apple; submission timing is controlled by the
team. Track both separately.

## Critical path

1. Canonical data contract
2. Auth/RLS/database
3. Reliable Capture/correction
4. Durable Watch + notifications
5. iOS/TestFlight
6. Security/legal/release package
7. Submission

When schedule pressure appears, reduce breadth before reliability. Keep one
excellent Capture path, one useful widget, and a narrow notification policy.

## Release packages after V1

### V2 - Connected Professional Continuity

- deeper Siri/App Intents and Spotlight entities;
- permissioned calendar and email context;
- Decision Memory and stronger outcome-linked learning;
- richer Share Extension and desktop companion;
- more capable Watch automation with bounded approval policies.

### V3 - Ambient Professional Intelligence

- Personal Rulebook with user control;
- Professional Operating Baseline and deviation detection;
- multi-surface continuity across iPhone, desktop, Watch, and later devices;
- document/travel context only where it belongs to an active Situation;
- carefully scoped autonomous actions with policy, audit, and revocation.

## Weekly operating cadence

- Monday: select one release outcome and freeze the week's scope.
- Daily: small branch/PR, explicit acceptance, no silent broadening.
- Midweek: integration and mobile QA, not just isolated implementation.
- Friday: demo the real build, update current state, risks, and next gate.
- Every two weeks: re-estimate the critical path while preserving the founder's
  release decision unless explicitly changed.

## Definition of release success

The first App Store build does not need the full ecosystem. It must make one
promise credible:

> Give ORYN fragmented work context, and it will maintain the Situation, help
> with the next move, and reliably carry the approved Watch without creating
> more noise.
