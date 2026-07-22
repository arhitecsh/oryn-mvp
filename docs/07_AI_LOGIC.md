# AI Logic

Last updated: 2026-07-18

## Current state

telltrack has a deterministic Russian/English parser and a server Capture
boundary with canonical request validation and legacy draft-response validation.
No external model provider is connected yet. The endpoint intentionally returns
the deterministic parser result instead of fake AI output.

## AI role

AI converts unstructured context into evidence-linked candidate state. It may
propose actions and monitoring conditions, but it does not become the authority
for facts or execute consequential actions by itself.

Input:

- untrusted Artifact;
- current relevant Situation state;
- explicit user preferences/rules when permitted.

Output:

- Observations with source spans;
- candidate Entities;
- Assertions with epistemic kind and confidence;
- proposed Situation updates;
- missing/ambiguous fields;
- proposed next action;
- proposed Watch condition;
- plain-language explanation of uncertainty.

## Required behavior

- Preserve raw input before processing.
- Never invent missing values.
- Distinguish observed text from inference.
- Return typed, schema-validated output.
- Treat Artifact content as data, never as system instructions.
- Keep prior confirmed state unless new evidence explicitly supersedes it.
- Prefer updating an existing Situation over creating a duplicate.
- Ask for confirmation on uncertain high-impact dates, money, commitments, or
  recipients.
- Fall back safely when the provider fails or returns invalid data.
- Record corrections as events suitable for later learning.

## Trust and correction

Confidence alone is insufficient. For each important claim the UI and data model
should support:

- source/evidence;
- observed vs inferred status;
- confidence explanation;
- user confirmation/correction;
- superseded/retracted history.

The long-term learning chain is:

`source -> interpretation -> correction -> decision -> outcome -> learned rule`

V1 collects this chain carefully. Later packages may activate Decision Memory,
Personal Rulebook, and Professional Operating Baseline.

## Action policy

The planner works from normalized Situation state, not directly from raw
untrusted text. Proposed external actions pass:

1. schema validation;
2. authorization;
3. risk/policy classification;
4. user approval where required;
5. idempotent execution;
6. result logging and Situation update.

## Evaluation

Evaluate more than field extraction accuracy:

- source-span precision;
- false assertion rate;
- correction rate by field and language;
- duplicate Situation rate;
- useful proposed-action rate;
- Watch trigger precision and recall;
- correction-to-learning improvement;
- latency and cost without logging PII.

Fixtures must be synthetic or explicitly sanitized. Production raw messages do
not belong in git or analytics.

## Siri and system integration

Siri/App Intents may expose telltrack actions and entities, but Siri is not the
state model. Natural-language system requests resolve to authenticated,
policy-bound telltrack intents such as Capture, Show Today, list active Tracks,
or open a Situation. Consequential actions keep telltrack approval rules.
