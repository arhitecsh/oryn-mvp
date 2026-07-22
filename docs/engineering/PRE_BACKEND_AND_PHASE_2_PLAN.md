# Pre-Backend and Phase 2 Plan

Status: P0 complete; backend gate open
Date: 2026-07-22

## Exit evidence

- canonical V1 contracts and Zod API boundaries exist;
- legacy WorkItem data maps through one tested compatibility adapter;
- Capture request IDs, duplicate detection, and Track transitions are tested;
- mandatory profession onboarding is removed and neutral Work Context is valid;
- RU and EN Capture were verified through the live mobile flow, including
  source, editable fields, Assertions, Situation, People/Money linkage;
- `pnpm typecheck`, `pnpm test:prebackend`, and `pnpm build` pass;
- 393x852 and 430x932 mobile layouts were checked without console errors.

P0 is not production completion. Offline queue, real file/voice ingestion, a
model provider, auth, RLS, persistence, and native iOS surfaces remain backend
and release work.

## P0 - maximum one to two focused days

1. Define canonical Artifact, Assertion, Situation, Person, MoneyRecord, Track,
   and Event contracts.
2. Define and test adapters from legacy `WorkItem`.
3. Define Zod boundaries for Capture and the first vertical backend slice.
4. Verify RU/EN Capture, editable draft, duplicate handling, Today, Situation
   Detail, People, Money, paid sync, reload, and local persistence.
5. Cover adapters, duplicate detection, Today signals, payment sync, and Track
   transitions with regression tests.

Do not redesign unrelated UI or start Supabase before P0 exits.

## B7A - Supabase core and RLS

Start with profiles, artifacts, situations, assertions, people,
situation_people, money_records, and events. Tracks may be a second migration,
but must exist before durable continuity is called complete. Assertions cannot
be deferred beyond the first Capture slice.

## B8A - Auth

Supabase SSR client, login, session persistence, protected routes, sign out,
and two-user isolation tests.

## B9A - first vertical slice

`Capture -> Artifact -> Assertions -> Situation -> reload`

The original source survives reload and a second user cannot access it.

## B9B-B10

People, Money, Mark paid, durable Track lifecycle, export, account deletion,
and controlled local import. Do not overbuild universal legacy sync for a small
tester base.
