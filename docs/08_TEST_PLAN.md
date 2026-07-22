# telltrack Test Plan

Last updated: 2026-07-22

## Automated baseline

Run the repository-supported checks:

```bash
pnpm install
pnpm build
pnpm typecheck
pnpm test:prebackend
```

Run parser/AI scripts and relevant tests when those files change. Test data must
be synthetic or sanitized.

## Core journey

1. Start from a clean install/state.
2. Capture an English or Russian work message.
3. Verify source preservation and extracted people/date/money/commitment.
4. Correct an uncertain field.
5. Save or update a Situation without duplication.
6. Open it from Work and Today.
7. Approve a useful action or assign a Watch.
8. Confirm `Tracking it` responsibility is understandable and truthful.
9. Trigger or resolve the Watch.
10. Verify People and Money remain synchronized with the Situation.

## Trust tests

- Observed fact, inference, recommendation, and user decision are distinguishable.
- Important assertions link to source evidence.
- Corrections preserve the original and create history.
- Low confidence cannot silently set high-impact money/date/recipient state.
- AI/provider failure falls back without data loss.
- Repeating the same Artifact does not create duplicate Situations.

## Today / State Delta tests

- Only material change appears.
- Know explains what changed.
- Decide requires a real user decision.
- Do offers a concrete prepared action.
- Watch shows what telltrack is carrying and why it returned.

## First-use and profession tests

- first Capture is reachable without choosing a profession;
- neutral context remains `unknown`, not `model`;
- optional Work Context persists after selection;
- legacy saved `freelancer` and `team` modes load without crashing;
- profession context changes interpretation/configuration, not navigation or
  database shape.
- Total density remains bounded.
- A no-change day can remain quiet.

## Security tests

- User A cannot read or mutate User B data.
- Missing/expired sessions are rejected server-side.
- Captured prompt-injection text is treated as Artifact data.
- Invalid AI/API payloads fail schema validation.
- External actions require approval and are idempotent.
- Logs, analytics, fixtures, and errors contain no raw PII.
- Export contains owned source and derived data.
- Delete removes or schedules deletion for both source and derived data.
- Secrets are absent from client bundles and git history.

## Mobile/iOS tests

- supported iPhone sizes and safe areas;
- keyboard and Capture sheet behavior;
- dynamic type and long text;
- loading, empty, error, retry, and offline states;
- push permission, delivery, grouping, and duplicate prevention;
- widget rendering, refresh, deep link, and quick Capture;
- clean install, relaunch, login refresh, and TestFlight update.

## Release criteria

- no known critical security, data-loss, or cross-account issue;
- core journey works from clean install;
- Capture failure has a usable recovery path;
- Watches survive restart and trigger correctly;
- notifications follow the Attention Covenant;
- crash/error monitoring works without PII;
- privacy/export/delete behavior is verified;
- App Store reviewer account and review notes work.

## Product-use evidence

TestFlight usage is for observing the real flow, not asking whether the idea
sounds good. Useful measures include:

- Capture completion and correction by important field;
- duplicate/false assertion rate;
- useful action approval/adaptation rate;
- Watch creation, trigger precision, and resolution;
- cases where telltrack surfaced a material risk or recovered context;
- return driven by maintained Situations rather than notification pressure.
