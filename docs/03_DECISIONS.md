# Product Decisions

Last updated: 2026-07-18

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

---

## Decision 007 — App Store only after B15

Date: 2026-07-17. Author: Valeriy.

V1 scope is the development tree B1–B15 (docs/V1_DEVELOPMENT_TREE.md): closed web/TestFlight version, fully built and user-tested.

App Store preparation (native shell, push notifications, submission) starts only after B15 is completed and tested. The "4 months to App Store" target from the master context is reinterpreted as "4 months to tested closed V1"; App Store submission is a separate phase after it.

Reason:

The B1–B15 tree sums to 10–16 weeks without native shell, push infrastructure, or App Store review. Shipping an unreliable extraction product to the App Store is a bigger risk than shipping later.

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
