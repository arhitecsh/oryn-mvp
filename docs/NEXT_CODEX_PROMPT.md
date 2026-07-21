# Next Codex Task - Reconcile V1 Data Contract

Use this only after the source-of-truth documentation PR is merged.

```text
You are working on ORYN State OS.

Before changing code, read README.md, AGENTS.md, CLAUDE.md,
docs/01_CURRENT_STATE.md, docs/03_DECISIONS.md,
docs/ROADMAP_4_MONTH_APP_STORE.md, docs/V1_DEVELOPMENT_TREE.md,
docs/04_ARCHITECTURE.md, and docs/05_DATA_MODEL.md. Inspect recent commits and
the actual current types/API code.

Task: reconcile the canonical V1 data contract before B7 database migrations.

Outcome:
- produce an evidence-based gap map between `lib/types.ts`, Capture/Today/
  Situation Detail behavior, AI Capture schemas, and B1 acceptance criteria;
- recommend the smallest typed migration that gives B7 one canonical schema;
- identify misleading completion claims or incompatible field names;
- define migration/adapter and rollback steps;
- do not implement Supabase or redesign UI in this task.

Deliverables:
1. current entity/type map;
2. required canonical V1 fields;
3. legacy fields and adapter strategy;
4. API/AI schema conflicts;
5. security and migration risks;
6. acceptance criteria for the implementation PR;
7. exact files the implementation will touch.

Do not treat PR/branch names as proof of completion. Run build/typecheck and
relevant existing scripts to verify the repository. Update current-state docs
only if you discover factual inaccuracies.
```
