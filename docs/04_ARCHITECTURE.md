# Architecture

Last updated: 2026-07-22

## Current architecture

telltrack is a Next.js/React/TypeScript mobile-first prototype. State is primarily
held in React and persisted in localStorage. The runtime is still partly based
on legacy `WorkItem` types even though Today and Situation behavior are visible.

Current implementation includes:

- deterministic Capture parser and adapter;
- local Artifacts and editable draft Situations;
- Today signal aggregation;
- Situation Detail, People, and Money links;
- an initial server AI Capture route with Zod validation and local fallback.
- canonical schema-v1 contracts, runtime Zod boundaries, and an adapter from
  legacy `WorkItem` for the backend migration.

There is no production database, auth, sync, Watch worker, native iOS shell, or
push infrastructure.

## Product architecture

Canonical trust chain:

`Artifact -> Observation -> Entity -> Assertion -> Situation`

Execution chain:

`Situation -> Decision -> Approved Action -> Outcome -> Watch/Memory update`

### Artifact

Immutable or versioned source input: text, image, voice, email, or document.

### Observation

A concrete source span or extracted fragment. It answers where a claim came
from without assigning final meaning.

### Entity

A normalized person, organization, project, payment, document, place, or other
domain identity.

### Assertion

A source-linked claim with epistemic status, confidence, valid time, system
time, and lifecycle state. Corrections supersede or retract assertions; they do
not erase evidence.

### Situation

A projection of current professional state assembled from active assertions,
relationships, money, actions, Watches, and events.

### Decision and Action

A user decision is stored separately from an AI recommendation. External
actions require approval and an idempotency key.

### Watch

A durable monitoring contract with a condition, due time, status, last check,
trigger reason, and resolution.

## Production direction

Use the simplest architecture that preserves provenance and security:

- PostgreSQL/Supabase as the primary data store;
- row-level security and server-side authorization;
- append-only events for meaningful corrections, approvals, and outcomes;
- relational tables plus JSON only where schema evolution requires it;
- one validated AI extraction path with deterministic fallback;
- background jobs for Watches and notifications;
- a thin native iOS layer for push, widget, Share Extension, App Intents, and
  App Store distribution.

Graph databases, multi-model routing, autonomous agents, and a separate vector
platform are not default V1 requirements.

## Security boundaries

- Client input and captured content are untrusted.
- The model never receives authority from text inside an Artifact.
- Secrets and privileged provider calls stay server-side.
- Every user-owned query is authorized independently of client filters.
- AI output is schema-validated and cannot directly execute an action.
- External actions pass policy, approval, and idempotency checks.
- Logs and analytics exclude raw content and PII by default.
- Export and deletion cover source data, derived data, and provider-stored data
  where applicable.

## System integration direction

Siri is a system interface, not telltrack's data model. telltrack should expose stable App
Entities and App Intents for actions such as:

- Capture in telltrack;
- Show Today;
- Show active Watches;
- Open a Situation;
- prepare an approved next action.

V1 may ship a minimal useful subset. V2 deepens Spotlight, App Intents,
calendar/email, and system surfaces. All surfaces use the same Personal State
Model.

## Architecture rules

- Migrate by adapter; do not destroy a working flow before replacement works.
- Separate ingestion from action execution.
- Store original source before model interpretation.
- Model meaningful time with both source/valid time and system/recorded time.
- Treat Situation as a projection, not an untraceable AI summary.
- Keep product-memory concepts possible in the schema without building every
  later feature in V1.
- Verify current code and acceptance criteria before claiming a branch complete.
