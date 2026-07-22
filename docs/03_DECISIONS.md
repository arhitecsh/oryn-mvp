# Product Decisions

Last updated: 2026-07-22

## Decision 001 - ORYN starts with professional continuity, not a generic life OS

ORYN begins with work-related opportunities, people, money, commitments, and
outcomes for independent professionals.

The long-term system can expand across professions and surfaces, but every
addition must strengthen the same state model rather than create an unrelated
module.

## Decision 002 - Preserve calm, premium, mobile-first behavior

ORYN should feel closer to a trustworthy system layer than a noisy AI product or
corporate CRM. Calm is behavioral, not merely visual: bounded density, material
change, clear responsibility, and no manufactured engagement.

## Decision 003 - Capture is the primary input action

The user should be able to hand ORYN fragmented context faster than manually
maintaining Notes, a spreadsheet, or CRM. Capture is not the entire value; it is
the entrance to maintained continuity.

## Decision 004 - Today replaces Radar; People and Money are Situation views

Radar/Cards are legacy product language.

- Today shows Know / Decide / Do / Watch as a State Delta.
- Work contains living Situations.
- People and Money remain clear dedicated surfaces, but derive meaning from
  Situations rather than becoming independent systems.

## Decision 005 - Preserve source and epistemic status

Raw Artifacts are stored separately from interpretation. Important claims keep
their source span, confidence, status, and correction history. Observed facts,
inferences, recommendations, and user decisions must not collapse into one AI
summary.

## Decision 006 - High-impact actions use bounded autonomy

ORYN can prepare and monitor. Sending messages, changing commitments, moving
money, or performing other consequential external actions requires explicit
approval until a later, separately approved policy exists.

## Decision 007 - Four months means App Store V1

Date: 2026-07-18. Owner: Valeriy.

The target is a working App Store V1 within four months, including iOS packaging,
TestFlight, submission preparation, and App Store submission. It must not be
silently reinterpreted as a closed web V1 followed by an unspecified launch.

Engineering must report schedule risk honestly and reduce implementation scope
where necessary without removing the reliable core, security baseline,
notifications, minimal useful widget, or launch work.

Any change to this target requires a new explicit founder decision in this file.

## Decision 008 - ORYN State OS is the internal product model

The canonical loop is:

`Capture -> Understanding -> Situation -> Action -> Watch -> Memory`

The underlying trust model is:

`Artifact -> Observation -> Entity -> Assertion -> Situation -> Decision -> Approved Action -> Outcome`

This model guides architecture and product behavior. It is not required as
consumer-facing terminology.

## Decision 009 - Professional Continuity is the primary category hypothesis

`State OS` explains the system internally. `Professional Continuity` currently
best expresses the user value: work keeps context and momentum when the user
stops carrying it all in working memory.

This remains a category hypothesis to develop with product evidence and
marketing work. `Situation Intelligence` is the reserve option.

## Decision 010 - Watches create a Continuity Contract

A Watch is not a reminder label. It is an explicit transfer of monitoring
responsibility with a condition, deadline, trigger, status, and visible reason
for resurfacing.

The intended user feeling is: **"ORYN has it."**

## Decision 011 - Today is a State Delta

Today prioritizes what changed since the user last looked. It should not repeat
the full database or reward frequent checking. A quiet day is a valid and
valuable state.

## Decision 012 - ORYN follows an Attention Covenant

ORYN interrupts only for material change, deadline risk, an approved Watch, or a
decision that genuinely requires the user. Notification volume is not a success
metric.

The highest-risk question is whether users understand and trust the capture-to-card workflow.

## Decision 013 - Compounding memory is the long-term moat hypothesis

The defensible asset is not raw message storage. It is the permissioned chain:

`source -> interpretation -> correction -> decision -> outcome -> learned rule`

Decision Memory, Personal Rulebook, and Professional Operating Baseline are
later product expressions of this chain. V1 should preserve the data needed for
them without forcing all three into the first release UI.

## Decision 014 - GitHub is the operational source of truth

Code, decisions, current state, roadmap, and handoffs must agree. Completion is
determined by code and acceptance criteria, not by branch or PR names. Meaningful
changes update documentation in the same PR.

## Decision 015 - The public brand is telltrack

Date: 2026-07-19. Owner: Valeriy.

The public product name changes from ORYN to `telltrack`. The logo, branded
product chrome, and intentional brand treatments use lowercase `telltrack`.
Normal prose, contracts, store/legal references, and company references use
`Telltrack`. Do not use `TellTrack`, `tellTrack`, or `TELLTRACK` without a
specific legal requirement.

The rebrand does not authorize a destructive mass rename. Legacy ORYN
filenames, component identifiers, and storage keys may remain temporarily until
an explicit migration preserves tester data and avoids unrelated regressions.

## Decision 016 - Work Memory is public; State OS remains internal

The public category hypothesis is `Work Memory`. `State OS` remains the internal
product and architecture model. The user-facing system is organized around:

`Tell -> Track -> Covered`

The internal product loop remains:

`Capture -> Understanding -> Situation -> Action -> Watch -> Memory`

`Professional Continuity` remains useful research language, but is no longer
the primary public category.

## Decision 017 - telltrack is the assistant; Siri is an interface

There is no separate Oryn character or persona in the current product
direction. Users address telltrack directly. Siri, App Shortcuts, the Action
Button, Share Extension, widgets, and other iOS surfaces are bounded entry and
retrieval interfaces to telltrack's state.

The preferred short invocation is `Telltrack it`, with localized phrases such
as `Запиши в telltrack`. Native integrations must never imply that Siri owns the
Situation, Track, or memory state.

## Decision 018 - Captured, Tracking, and Covered are distinct promises

Capture means telltrack received and interpreted an Artifact. Track means the
system explicitly accepted a monitoring responsibility with a condition,
timing, and trigger. Covered is a scoped emotional state, not a blanket claim.

The product may say `Everything you've shared is covered` only when the scope
is truthful. It must not claim active monitoring when no Track exists or the
background system cannot reliably perform it.

## Decision 019 - Profession context never blocks first value

Date: 2026-07-22. Owner: Valeriy, delegated product decision to Codex.

The initial profession-selection gate is removed. A new user starts with a real
message and reaches Capture before being asked to configure a profession.

Profession is an optional Work Context that improves vocabulary, defaults,
missing-field rules, and suggested actions. It can be selected later or
suggested from repeated Captures. The neutral state is valid and must not be
silently treated as `model`.

V1 evaluates one shared architecture across `Creative & Talent Work`: models,
photographers, creators, stylists, and agents/managers. These are fixture and
quality cohorts, not five separate products or five equal GTM segments.

## Decision 020 - Profession Packs are configuration, not product forks

Profession Packs may define terminology, Situation types, important fields,
money structures, Track templates, confirmation rules, examples, and suggested
actions. They share the canonical State OS contracts, navigation, and backend.

V1 records optional profession context and quality metrics by profession and
language. Full configurable packs are a V1.1 hypothesis.

## Decision 021 - Freemium limits remain hypotheses until measured

The principle is accepted: do not paywall the basic act of handing work context
to telltrack. Paid value should come from intelligence, volume, maintained
continuity, advanced Tracks, and deeper memory.

Perpetual freemium and proposed limits such as 30 Smart Captures per month or
three active Tracks are hypotheses, not launch commitments. They require cost,
retention, abuse, and willingness-to-pay evidence before implementation.

## Decision 022 - Pre-backend reconciliation is timeboxed

Before Supabase, spend no more than one to two focused engineering days on the
canonical V1 contracts, adapter from legacy `WorkItem`, API/Zod boundaries,
mobile QA, and regression tests. This is a migration gate, not a redesign.

Source-linked Assertions belong in the first production Capture vertical slice.
Capture must not write untraceable AI fields directly into Situations.
