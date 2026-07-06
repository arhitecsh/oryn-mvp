# Next Codex Prompt

Use this after the GitHub repo is created and the source code is pushed.

```txt
You are working on ORYN MVP.

Before coding, read:
- README.md
- AGENTS.md
- docs/00_PRODUCT_BRIEF.md
- docs/01_CURRENT_STATE.md
- docs/02_BACKLOG.md
- docs/03_DECISIONS.md
- docs/04_ARCHITECTURE.md
- docs/06_UI_SPEC.md
- components/oryn-prototype.tsx
- components/screens.tsx
- components/app-shell.tsx
- components/capture-sheet.tsx
- components/ui.tsx
- lib/types.ts
- lib/mock-data.ts
- lib/capture-parser.ts

Task: implement B-001 — Repo hygiene and project memory setup.

Scope:
1. Add or update project docs if missing.
2. Verify .gitignore excludes node_modules, .next, env files, tsconfig.tsbuildinfo, .DS_Store.
3. Run pnpm install if needed.
4. Run pnpm build.
5. Run pnpm typecheck.
6. Do not redesign the app.
7. Do not add backend.
8. Do not add Supabase yet.
9. Do not rewrite components unless required to fix build/typecheck.

After implementation:
- update docs/01_CURRENT_STATE.md
- create /handoffs/YYYY-MM-DD-session-01.md
- list changed files
- list commands run
- list remaining issues
- recommend one next task
```
