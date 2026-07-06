# Backlog

## Phase 0 — Repo and testing foundation

### B-001: Repo hygiene and project memory setup

Goal:

Make the repo safe for Codex, Claude, and ChatGPT collaboration.

Acceptance criteria:

- README.md is updated
- AGENTS.md exists
- CLAUDE.md exists
- docs/ folder exists
- handoffs/ folder exists
- .gitignore excludes local/generated files
- project runs locally
- pnpm build passes
- pnpm typecheck passes

Status: Not started

---

### B-002: Deploy to Vercel

Goal:

Make ORYN openable as a normal link on phone.

Acceptance criteria:

- GitHub connected to Vercel
- Production preview deploys
- Mobile view works
- No local-only assumptions block testing
- README includes preview/testing instructions

Status: Not started

---

### B-003: Create tester mode / empty state switch

Goal:

Let testers see both demo data and a clean first-use state.

Acceptance criteria:

- user can reset prototype data
- user can start with empty state
- empty state explains what to paste or capture
- demo state remains available

Status: Not started

---

### B-004: Improve Russian and English capture examples

Goal:

Make Capture useful for the first real user tests.

Acceptance criteria:

- parser handles common Russian booking language
- parser handles common English booking language
- example inputs are realistic for models/creators/photographers
- created cards show missing details clearly

Status: Not started

---

### B-005: Simplify onboarding copy

Goal:

Make non-technical testers understand the product quickly.

Acceptance criteria:

- onboarding explains ORYN in plain language
- role selection remains simple
- no abstract AI/product jargon
- Russian/English copy direction is ready

Status: Not started

---

### B-006: Add export/import/reset prototype data controls

Goal:

Make testing safer and repeatable.

Acceptance criteria:

- export local prototype state to JSON
- import JSON state
- reset state
- clear confirmation copy
- no backend required

Status: Not started

---

## Phase 1 — Better prototype validation

### B-007: Improve Capture result preview

Goal:

Before creating a card, show what ORYN understood.

Acceptance criteria:

- preview includes client, date, money, missing fields, next action
- user can edit before saving
- user can cancel
- raw input is preserved

Status: Not started

---

### B-008: Add user testing script inside docs

Goal:

Prepare a repeatable validation process.

Acceptance criteria:

- docs/10_USER_TESTING_SCRIPT.md exists
- script includes tasks for 5-10 users
- script asks users to paste real-ish work messages
- script records confusion points and willingness to pay

Status: Not started

---

## Phase 2 — Real AI and backend, only after validation

### B-009: Add real AI parser behind feature flag

Goal:

Replace or supplement local parser with AI extraction.

Acceptance criteria:

- API route exists
- AI returns structured JSON
- local parser remains fallback
- raw capture is preserved
- no app crash on AI failure

Status: Later

---

### B-010: Add backend database

Goal:

Persist data beyond browser localStorage.

Acceptance criteria:

- database schema approved
- user data model defined
- migration path from localStorage is planned
- auth decision is made

Status: Later
