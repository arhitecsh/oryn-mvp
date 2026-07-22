# UI Specification

Last updated: 2026-07-18

## Experience direction

telltrack is calm, premium, mobile-first, and system-like. It should feel like relief
and reliable delegation, not another productivity dashboard requiring care.

Calm is expressed through behavior:

- show material change, not every stored fact;
- keep a stable information hierarchy;
- explain why an item appeared;
- make responsibility and uncertainty visible;
- allow the interface to be quiet when nothing needs attention.

## Navigation

Current primary surfaces:

- Today
- Work
- Capture
- Money
- People

Memory and archive behavior should be accessible through Situations, People,
search, and history rather than forcing another high-priority tab.

## Today - State Delta

Purpose: answer "What changed, what needs me, and what is telltrack watching?"

Signal types:

- **Know:** confirmed material change;
- **Decide:** a bounded decision only the user can make;
- **Do:** a prepared, useful next action;
- **Watch:** responsibility telltrack is actively carrying.

Rules:

- 3-5 important items, not a complete dashboard;
- each item states why it matters;
- changed information links to its source and Situation;
- unchanged Watches do not demand attention;
- quiet/clear state is a successful outcome.

## Work - Situations

Purpose: show living professional state.

Each Situation should communicate:

- current outcome/status;
- latest material change;
- people and money involved;
- open decision or action;
- active Watch;
- confidence/source where relevant.

Avoid treating Situations as visually renamed task cards.

## Situation Detail

Recommended hierarchy:

1. current state and outcome;
2. material change / decision / next action;
3. active Watches and responsibility;
4. people and money;
5. evidence and assertions;
6. decision/outcome history.

Epistemic presentation:

- source text or evidence is clearly available;
- observed fact, inference, recommendation, and user decision use distinct
  language and treatment;
- uncertainty is explained in plain language, not only as a percentage;
- correction is easy and preserves history.

## Capture

Purpose: transfer fragmented context into maintained continuity.

Capture accepts text first and expands to screenshot, voice, file, Share
Extension, and system intents as implemented.

The peak moment is not "AI parsed a message." It is:

1. telltrack shows what it understood;
2. the user corrects or confirms important uncertainty;
3. telltrack creates/updates the Situation;
4. telltrack proposes the next action;
5. the user assigns a Track and sees **"telltrack has it."**

## First use and Work Context

The first value must never be blocked by a profession questionnaire.

- the primary entry is **Start with a message** -> Capture -> editable draft Situation;
- Work Context is optional and defaults to neutral Creative & Talent Work;
- a concrete profession may be selected later or suggested after enough evidence;
- profession settings may tune language, fields, and parsing examples, but must
  not create separate products, schemas, or navigation;
- declining to choose a profession is a valid permanent state.

## People

Purpose: relationship continuity, not CRM administration.

Show shared Situations, current open loops, money context, recent decisions, and
the next relevant interaction. Avoid contact-card decoration without useful
state.

## Money

Purpose: understandable financial state attached to professional work.

Show expected, invoiced, received, and overdue money with Situation drill-down.
Trust requires source, status, date, and correction. Avoid accounting complexity
that is unrelated to continuity.

## Notifications and widget

Notifications follow the Attention Covenant:

- material change, approved Watch trigger, deadline risk, or required decision;
- explain why now;
- group non-urgent information;
- no engagement reminders or guilt.

The minimal V1 widget should expose a tiny useful state, such as the next
material item or active Watches, and provide quick Capture. It must not become a
dense miniature dashboard.

## Visual rules

- Native-feeling typography, spacing, controls, and motion.
- Restrained multi-color palette; no generic AI gradients as the identity.
- Cards only for real objects or controls, not every page section.
- Compact panel typography; no hero-sized text inside app surfaces.
- Stable control dimensions and mobile safe areas.
- Clear source and status icons with tooltips/accessibility labels.
- High contrast, dynamic type resilience, keyboard/focus support where relevant.

The existing palette and Record control may evolve. They are not more important
than clarity, trust, and native-feeling behavior.
