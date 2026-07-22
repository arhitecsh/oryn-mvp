# V1 Data Contract

Status: canonical pre-backend contract
Schema version: 1
Date: 2026-07-22

Runtime definitions live in:

- `lib/state-contracts.ts`;
- `lib/state-contract-schemas.ts`;
- `lib/work-item-state-adapter.ts`.

`WorkItem` remains a temporary UI/runtime model. It is not the database schema.

## Ownership and IDs

Every production record is owned server-side by `ownerId`. Client filters never
replace authorization or RLS. IDs are stable strings; API mutations also carry
`clientRequestId` for idempotency.

## Core records

### Artifact

Original input with kind, raw content/storage reference, source channel,
context, and creation time. It is stored before remote interpretation.

### Assertion

One typed claim about a Situation. It keeps epistemic status, lifecycle status,
confidence, source references, and confirmation time. Corrections retract or
supersede; they do not silently rewrite evidence.

### Situation

Current work-state projection: identity, optional profession context, kind,
status, client/person link, schedule labels, risks, missing fields, actions, and
source Artifact IDs.

### Person, MoneyRecord, Track, Event

People and Money link to Situations. Track is a responsibility contract with a
condition, due time, and lifecycle. Event is append-only meaningful history.

## Legacy mapping

| `WorkItem` field | Canonical destination |
|---|---|
| `id`, `title`, `type`, `status` | Situation |
| `client`, `personId` | Situation now; Person relation after normalization |
| `date`, `time`, `location`, `usage` | active Assertions plus Situation projection |
| `gross`, `currency`, `paymentStatus` | MoneyRecord plus source-linked Assertions |
| `risks`, `missingFields`, `nextActions` | Situation projection |
| `sourceSnippet`, `sourceChannel`, `artifactId` | Artifact and source references |
| `assertions` | Assertions |
| `watches` | Tracks |
| `history` | Events |
| `segment`, `rate`, `net`, display copy | adapter/projection; never copied blindly |

## Profession boundary

Neutral `unknown` is valid. Work Context is optional and lives at profile or
Capture context level. Profession Packs are configuration IDs, not tables per
profession. The first Capture cannot require a profession choice.

## First backend vertical slice

`CaptureRequest -> Artifact -> Assertions -> Situation -> reload`

Acceptance:

1. Artifact persists before model/provider work.
2. AI output passes canonical Zod schemas.
3. Important projected values have source-linked Assertions.
4. Duplicate `clientRequestId` does not duplicate records.
5. User B cannot read or mutate User A records.
6. Reload rebuilds the same Situation and source chain.
7. Invalid data returns the canonical `ApiErrorSchema` shape.

## B7A migration coverage

| Table | Created in B7A | Remaining |
|---|---|---|
| `profiles` | yes | — |
| `artifacts` | yes | — |
| `situations` | yes | — |
| `situation_artifacts` | yes (join table) | — |
| `assertions` | yes | — |
| `people` | no | planned in B? |
| `situation_people` | no | planned in B? |
| `money_records` | no | planned in B? |
| `tracks` | no | before durable Track behavior |
| `events` | no | after first vertical slice |

## Initial table direction

`profiles`, `artifacts`, `situations`, `assertions`, `people`,
`situation_people`, `money_records`, and `events`. Add `tracks` before durable
Track behavior is enabled. Observation/entity normalization can expand after
the first vertical slice while Assertions retain provenance from day one.
