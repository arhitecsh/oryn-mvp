# Oryn MVP 0.1 Code Review Packet

Use this file together with the main product review prompt:

`oryn_mvp_0_1_chatgpt_review_prompt.md`

This packet tells ChatGPT, Claude, Cursor, or another reviewer exactly what code to inspect and what output to produce.

---

## Project Summary

Oryn MVP 0.1 is a front-end prototype for a personal operating dashboard for creative careers.

Stack:

- Next.js
- React
- TypeScript
- Tailwind CSS
- Local mock data
- No backend
- No database
- No auth
- No real AI calls

Current UX:

- Dark, mobile-first interface
- Desktop shows app in a centered phone-like frame
- Bottom navigation: Today, Board, Money, People, Portfolio
- Global Capture button opens a bottom sheet
- Money screen supports manual balance and goal entry
- Goal progress is shown with a progress bar

---

## Files To Upload For Code Review

Upload these files first:

1. `package.json`
2. `tailwind.config.ts`
3. `app/globals.css`
4. `app/layout.tsx`
5. `app/page.tsx`
6. `lib/types.ts`
7. `lib/mock-data.ts`
8. `components/oryn-prototype.tsx`
9. `components/app-shell.tsx`
10. `components/capture-sheet.tsx`
11. `components/screens.tsx`
12. `components/ui.tsx`

If the reviewer asks for more, also upload:

13. `tsconfig.json`
14. `next.config.mjs`
15. `postcss.config.mjs`

Do not upload:

- `.next/`
- `node_modules/`
- `pnpm-lock.yaml` unless dependency resolution is being reviewed

---

## Code Review Prompt

You are reviewing the source code for Oryn MVP 0.1.

Act as a senior front-end architect and product-minded code reviewer.

Your job is to identify:

- Bugs
- Broken UI states
- Poor component boundaries
- Overloaded components
- State-management problems
- TypeScript weaknesses
- Accessibility issues
- Unclear data model choices
- Styling inconsistencies
- Mobile usability risks
- Performance risks
- Test gaps
- Places where the code makes future backend integration harder
- Places where the implementation overbuilds or underbuilds the MVP

Do not rewrite the whole app unless necessary. Give precise, high-leverage recommendations.

---

## Required Review Format

### 1. Overall Code Verdict

Give a short verdict:

- Is the code understandable?
- Is it easy to modify?
- Is it MVP-safe?
- What is the biggest technical risk?
- What is the biggest product/UX risk caused by code structure?

Score 1-10:

- Component structure
- State handling
- Type safety
- Styling consistency
- Accessibility
- Maintainability
- Readiness for user testing

### 2. Critical Findings

List findings by severity:

- P0: must fix before demo/user testing
- P1: should fix soon
- P2: improve later

For each finding include:

- File
- Approximate line or component
- Problem
- Why it matters
- Recommended fix
- Example code if useful

### 3. Component Architecture Review

Review:

- `OrynPrototype`
- `AppShell`
- `CaptureSheet`
- `TodayScreen`
- `BoardScreen`
- `MoneyScreen`
- `PeopleScreen`
- `PortfolioScreen`
- `AgencyPreviewScreen`
- `ui.tsx` shared components

For each:

- Is it too large?
- Does it own the right state?
- Should anything be extracted?
- Is the prop API clean?
- Is it reusable in the right way?

### 4. State and Data Flow Review

Review:

- active tab state
- stage/onboarding state
- selected work/person state
- capture state
- money state
- follow-up state
- portfolio state
- mock data initialization

Identify:

- State that should be derived
- State that should move down
- State that should move into a reducer
- State that will become backend data later
- State that should be persisted locally for prototype usefulness

### 5. TypeScript Review

Check:

- Type coverage
- Narrow unions
- Repeated literals
- Missing helper types
- Money/currency handling
- Status modeling
- Capture context modeling
- Person/work relationships

Recommend exact type changes.

### 6. Money and Goals Code Review

Review the manual balance and goal implementation.

Check:

- Input parsing
- Empty values
- Negative values
- Currency assumptions
- Progress calculation
- Division-by-zero safety
- Local state synchronization
- UX after Save
- Whether the data model should separate balance goal from monthly income target

Give a better model if needed.

### 7. Capture Flow Code Review

Review:

- Capture tabs
- Fake AI preview
- Confirm behavior
- Local-state updates
- Success state
- Context-specific capture actions
- Accessibility of bottom sheet

Identify what is fragile and how to improve it.

### 8. Styling and Design System Review

Review:

- Tailwind token usage
- Dark theme colors
- Rounded corner consistency
- Button variants
- Status labels
- Progress bars
- Cards
- Input fields
- Bottom navigation
- Floating capture button

Recommend a cleaner token/variant system if useful.

### 9. Accessibility Review

Check:

- Button labels
- Inputs and labels
- Focus states
- Keyboard navigation
- Bottom sheet semantics
- Color contrast
- Tap target sizes
- Screen reader behavior
- Reduced motion considerations

Give exact fixes.

### 10. Testing Plan

Recommend tests for:

- Capture confirm updates
- Money goal save
- Progress calculations
- Tab switching
- Work detail actions
- Portfolio public/private toggle
- Accessibility smoke tests

Use the simplest testing stack recommendation for this MVP.

### 11. Refactor Plan

Give a practical refactor plan:

- Step 1: fastest cleanup
- Step 2: state/data improvements
- Step 3: UI consistency
- Step 4: tests
- Step 5: future backend readiness

Each step should include exact files to touch.

### 12. Developer Checklist

Create a checklist:

- [ ] Fix ...
- [ ] Extract ...
- [ ] Rename ...
- [ ] Add ...
- [ ] Test ...

### 13. Update Log

Every code review response must end with an update log format:

Version/date:

What changed:

Why it changed:

Files changed:

User-facing impact:

Technical risk:

How to test:

Next recommended update:

---

## Known Current Files

Main files:

- `app/page.tsx`
- `app/layout.tsx`
- `app/globals.css`
- `components/oryn-prototype.tsx`
- `components/app-shell.tsx`
- `components/capture-sheet.tsx`
- `components/screens.tsx`
- `components/ui.tsx`
- `lib/types.ts`
- `lib/mock-data.ts`

Scripts:

- `pnpm dev`
- `pnpm build`
- `pnpm start`
- `pnpm typecheck`

---

## Reviewer Standard

Review the code as if this MVP should become:

- easy to demo
- easy to user-test
- easy to iterate
- easy to connect to a backend later
- hard to break accidentally
- simple enough for one founder/designer/developer to keep improving quickly

Be severe, specific, and useful.
