# Data Model

Last updated: 2026-07-22

## Current implementation truth

`lib/types.ts` still uses `WorkItem` as a major runtime contract, with local
assertion, watch, event, people, money, Artifact, and DraftSituation extensions.
This is a transition model, not the final production schema.

The reviewed schema-v1 contract and legacy adapter now live in
`lib/state-contracts.ts`, `lib/state-contract-schemas.ts`, and
`lib/work-item-state-adapter.ts`. See `engineering/V1_DATA_CONTRACT.md` before
creating migrations.

Do not design production migrations from branch names. Reconcile the actual
types and B1 acceptance criteria before B7.

## Canonical V1 entities

### Artifact

- `id`, `userId`
- `kind`: text, image, voice, email, file
- `rawContent` or secure storage reference
- `sourceChannel`, metadata
- `ingestedAt`, retention/deletion state
- content hash for duplicate detection

### Observation

- `id`, `artifactId`
- source span / coordinates / timestamp
- extracted text or normalized value
- extraction method and recorded time

### Entity

- `id`, `userId`
- kind, canonical name, aliases
- matching status and evidence
- merge/split history where required

### Assertion

- `id`, `situationId`, optional entity references
- subject, predicate, object/value
- epistemic kind: observed, inferred, hypothesis, user-confirmed
- lifecycle status: active, superseded, retracted
- confidence and source observation/span
- `validFrom`/`validTo`: when the claim applies
- `recordedAt`: when ORYN learned it
- supersedes/retracts relationship

### Situation

- `id`, `userId`, title, type, outcome
- optional neutral profession context / pack configuration; never a mandatory
  first-run dependency
- status: draft, active, needs-decision, waiting, resolved, archived
- linked assertions, entities, people, money, Watches, actions
- source Artifact references
- created/updated timestamps

### Decision

- `id`, `situationId`, userId
- decision and alternatives considered
- rationale/source context where provided
- decidedAt
- optional outcome link

### ProposedAction / ApprovedAction

- action type, payload preview, risk level
- proposed by and reason
- approval status, approvedBy/At
- idempotency key, execution status, provider reference

### Watch

- `id`, `situationId`, userId
- condition and expected event
- due/check time and cadence
- status: active, triggered, resolved, paused
- last checked time, trigger reason, resolution
- notification policy

### Outcome

- `id`, `situationId`
- result type and value
- source/evidence
- occurredAt and recordedAt
- links to decisions/actions where relevant

### LearnedRule (later package, schema-compatible)

- user-visible rule and domain
- evidence from corrections/decisions/outcomes
- confidence, status, created/updated time
- user confirmation and delete/disable controls

### Event

Append-only meaningful history: captured, assertion corrected, decision made,
action approved/executed, Watch created/triggered/resolved, outcome recorded,
rule confirmed.

## People and Money

People and Money are projections over Situations and underlying records. They
may have dedicated tables and views, but should not duplicate professional state
without stable IDs and source links.

## Production tables direction

- users / profiles
- artifacts / observations
- entities / entity_aliases
- assertions
- situations / situation_entities
- people
- money_records
- decisions
- proposed_actions / action_executions
- watches
- outcomes
- events
- learned_rules (later activation)

For the first vertical slice, use the smaller reviewed table order in
`engineering/V1_DATA_CONTRACT.md`; do not create every future table at once.

## Data invariants

1. Raw source and model interpretation are separate.
2. User ownership is enforced server-side on every record.
3. Corrections append history; they do not overwrite evidence silently.
4. A Situation can be rebuilt from current assertions and events.
5. AI confidence never replaces epistemic status or source.
6. Approved actions are auditable and idempotent.
7. Deletion/export covers both source and derived personal data.
8. No raw personal content is placed in analytics or fixtures.
