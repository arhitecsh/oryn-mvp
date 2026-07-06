# Architecture

## Current architecture

ORYN MVP 0.1 is a frontend prototype.

Current stack:

- Next.js
- React
- TypeScript
- Tailwind CSS
- lucide-react
- localStorage
- local mock data

## Main source files

### app/page.tsx

Renders the root OrynPrototype component.

### components/oryn-prototype.tsx

Main app orchestration.

Owns:

- stage
- mode
- active tab
- work items
- people
- money records
- money snapshot
- follow-ups
- portfolio items
- metrics
- capture state
- selected work/person
- localStorage persistence

### components/app-shell.tsx

Mobile app frame.

Owns:

- header
- bottom navigation
- floating Record button
- centered phone-like desktop presentation

### components/screens.tsx

Main screens.

Contains:

- Landing
- Onboarding
- Radar
- Cards
- Money
- People
- Archive
- agency preview
- supporting screen-level UI

This file is large and may later be split, but do not refactor it before a clear need.

### components/capture-sheet.tsx

Capture bottom sheet.

Owns:

- Speak / Paste / Screenshot / Ask tabs
- input text
- preview state
- confirm flow

### components/ui.tsx

Shared UI components and formatting helpers.

### lib/types.ts

Product domain types.

### lib/mock-data.ts

Initial demo data.

### lib/capture-parser.ts

Prototype-only local parser for turning capture text into work/money records.

## Current data flow

1. User opens Capture.
2. User enters or accepts text.
3. CaptureSheet calls onConfirm.
4. OrynPrototype uses local parser.
5. New work card or money record is created.
6. State updates in React.
7. State persists to localStorage.

## Future architecture direction

Only after validation:

1. Add real AI parser API route.
2. Add backend database.
3. Add auth.
4. Add import/export/migration from localStorage.
5. Add external integrations only if the user testing proves need.

## Architecture warnings

Do not add backend before basic user testing unless needed for deployment.

Do not split every component too early.

Do not add global state management yet unless OrynPrototype becomes impossible to safely edit.

Do not mix prototype demo logic with future production claims.
