# Handoff - Source of Truth and Vercel Repair

Date: 2026-07-18
Branch: `docs/state-os-source-of-truth`
PR: #8

## Outcome

- synchronized canonical product, roadmap, architecture, UI, AI, security, and
  agent documentation with ORYN State OS;
- added the four-month App Store roadmap and full value/psychology research;
- reproduced the failing Vercel install locally;
- updated `pnpm-lock.yaml` for the previously added `zod` dependency;
- corrected the AI Capture route import for `lib/zod-schemas.ts`;
- removed redundant unreachable checks in Capture preview without changing its
  intended behavior.

## Verification

- `pnpm install --frozen-lockfile` succeeds after lockfile update
- `pnpm typecheck` passes
- `pnpm build` passes
- `pnpm test:parser` passes
- `pnpm test:signals` passes
- `pnpm test:people` passes
- `pnpm test:money` passes
- `git diff --check` passes

## Root cause

The Vercel failure was inherited from the AI Capture commit on `main`, not caused
by the documentation changes. `package.json` declared `zod`, while
`pnpm-lock.yaml` did not. Once dependency installation was repaired, TypeScript
also exposed a wrong relative schema import and redundant narrowed comparisons.

## Remaining

- wait for the refreshed Vercel deployment on PR #8;
- merge only after the new Vercel check is green;
- after merge, use `docs/NEXT_CODEX_PROMPT.md` for the data-contract
  reconciliation task.
