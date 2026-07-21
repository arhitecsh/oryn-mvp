# Telltrack Master Context Addendum

Version: 1.0  
Date: 2026-07-21  
Status: approved clarification to the Telltrack Master Context dated 2026-07-19

This addendum clarifies local-first Capture, reduces unnecessary V1 terminology,
and updates V2–V4 direction. It does not claim that planned behavior is already
implemented.

Where this addendum conflicts with sections 4, 6, 9, 13, 14, or 21 of the
2026-07-19 master context, this addendum takes precedence until the master file
is consolidated.

## A. Simplified product and implementation loop

The external loop remains:

`Tell -> Track -> Covered`

The practical internal loop for V1 is:

`Capture -> Situation -> Track -> Outcome -> Memory`

Understanding, actions, corrections, and change detection remain important
behaviors, but they do not each need to become a separate product object or
user-facing step.

## B. Minimal V1 model

V1 should use the smallest model that preserves source, state, responsibility,
and history:

- **Source**: original evidence. `Artifact` may remain the internal code name.
- **Situation**: the current state of a professional matter.
- **Track**: an accepted responsibility with condition, owner, expected time,
  trigger behavior, and resolution.
- **Event**: a correction, material change, action, alert, or outcome.
- **Person**: relationship context linked to Situations.
- **MoneyEntry**: expected, invoiced, due, overdue, received, or disputed money
  linked to a Situation.

Important extracted fields may include source reference, confidence, and
fact/inference status as metadata.

Separate top-level Observation, Entity, Assertion, Commitment, Decision,
Approved Action, and Outcome tables are not required in V1 unless a concrete
acceptance criterion cannot be met without them.

A graph database is not part of V1.

## C. Terminology simplification

The following phrases remain useful strategy principles but should not become
primary navigation, product copy, or mandatory services:

- **Verified Work Memory** means source-linked, correctable memory.
- **Commitment Engine** means reliable Track behavior.
- **Correction Flywheel** means learning from user corrections.
- **State OS** remains an internal long-term architecture hypothesis.
- **Rescue Rate** remains a product metric.

User-facing concepts stay limited to Capture, Situation, Track, Today, People,
Money, and Covered.

## D. Local-first Capture

Capture is local-first.

The source must be preserved locally before remote AI, synchronization, or
server enrichment begins. Cloud processing can improve quality but cannot be a
condition for source safety.

Required behavior:

- accepted Sources survive network loss, provider failure, app termination, and
  restart;
- text and screenshot Capture can create a useful offline draft where device
  capabilities permit;
- deterministic RU/EN validation covers critical dates, money, percentages,
  time, people, and common work statuses;
- voice Capture saves audio first and uses local transcription where supported;
- unsupported local transcription becomes pending processing, not failed
  Capture;
- explicit user corrections cannot be overwritten silently;
- synchronization and alerts are idempotent;
- no raw captured content enters analytics or logs;
- the selected native persistence and background-processing frameworks are
  chosen only after the packaging and shared-storage spike.

The approved detailed specification is `docs/LOCAL_FIRST_CAPTURE.md`.

## E. V1 scope clarification

This decision does not add a new V1 module. It changes the reliability
requirements of existing Capture.

V1 must include:

- local acknowledgment and durable Source save;
- resumable processing state;
- useful offline draft fallback;
- deterministic validation of critical fields;
- safe voice preservation;
- idempotent synchronization and duplicate prevention;
- recovery tests;
- privacy-safe Capture, correction, Track, and Rescue metrics.

V1 does not require:

- a bundled large local LLM;
- identical AI quality on every device and locale;
- a graph database;
- autonomous messenger reading;
- autonomous message sending;
- a preselected persistence framework before the iOS spike.

## F. Updated V2 — Connected Work Memory

Goal: connect more real work context while increasing accuracy, trust, and
retention.

- richer Share Extension and document ingestion;
- permissioned email and calendar context;
- clearer source-linked evidence and change history;
- learning from corrections and repeated choices;
- stronger Track rules and material-change detection;
- deeper Siri/App Intents, Spotlight, widgets, and desktop companion;
- People and Money memory derived from Situations;
- visible and editable personal rules;
- improved multilingual and profession-aware parsing based on observed errors.

V2 does not introduce autonomous sending by default, generic CRM pipelines, or
unrelated assistant modules.

Success condition: Telltrack becomes more accurate and useful over time without
requiring manual CRM maintenance.

## G. Updated V3 — Adaptive Professional Continuity

Goal: maintain professional continuity across sources, devices, and repeated
work patterns.

- cross-source Situation updates;
- personal operating patterns and meaningful deviation detection;
- continuity across iPhone, Mac, Watch, AirPods, and later approved surfaces;
- bounded approved actions with audit, undo, pause, and revocation;
- profession-aware extraction and risk rules learned from real usage;
- outcome-informed next actions;
- shared Situations for agents or small teams where responsibility and privacy
  boundaries are explicit;
- selected APIs and integrations after the core contract stabilizes;
- portable user-controlled memory and correction history.

Success condition: Telltrack reliably understands what changed, who owes what,
what outcome is expected, and when the user is actually needed.

## H. V4 research direction — Work Memory Infrastructure

V4 is exploratory, not committed scope.

Future hypothesis: Telltrack becomes a user-controlled memory and responsibility
layer between professional communication and action.

Potential capabilities:

- a permissioned personal Work Graph spanning Sources, Situations, people,
  money, commitments, decisions, and outcomes;
- access through phone, desktop, watch, earbuds, glasses, and third-party
  assistants;
- structured commitment exchange between people or approved agents;
- proactive detection of conflicts, missing terms, payment risk, and meaningful
  relationship changes;
- private local processing where practical;
- memory portability, APIs, and SDKs for professional platforms;
- multi-party Situations that share only necessary context;
- long-term explainable professional memory.

V4 is not a generic Jarvis. It remains Work Memory and professional continuity.

Success condition: Telltrack becomes trusted infrastructure that remembers
professional reality, maintains accepted responsibilities, and coordinates safe
action across tools.

## I. Updated immediate sequence

1. Finish the canonical minimal Situation/Track contract.
2. Prove the native packaging, shared-storage, and background-processing path.
3. Implement durable local Source save and resumable Capture state.
4. Add offline text and screenshot processing with RU/EN validation.
5. Add voice preservation and supported on-device transcription.
6. Add idempotent sync and recovery tests.
7. Validate the complete Capture -> Situation -> Track -> useful alert ->
   Covered loop on real work messages.
8. Expand sources only after Capture adoption, Track activation, and Rescue
   Events are observed.
