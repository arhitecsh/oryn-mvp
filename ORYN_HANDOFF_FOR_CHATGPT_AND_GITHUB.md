# Oryn MVP 0.1 — ChatGPT and GitHub Handoff

Last updated: 2026-07-06

## What This Is

Oryn is a mobile-first interactive MVP prototype for an AI booking assistant for models, creators, photographers, stylists, freelancers, and small creative teams.

The product idea:
Oryn turns work messages, screenshots, pasted notes, and voice-style inputs into clean job cards, follow-ups, money tracking, goal progress, contacts, and a private work archive.

This is not a production backend app yet. It is a polished frontend prototype built for testing UX, product logic, and MVP direction with people.

## Current Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- lucide-react icons
- Local mock data
- Browser `localStorage` persistence
- No backend
- No auth
- No real AI API connection
- No database
- No payment integration

## Project Folder

Local project path:

```txt
/Users/polinapakhomova/Documents/Codex/2026-06-29/files-mentioned-by-the-user-build
```

## Main Files

```txt
app/page.tsx
app/globals.css
components/oryn-prototype.tsx
components/app-shell.tsx
components/screens.tsx
components/capture-sheet.tsx
components/ui.tsx
lib/mock-data.ts
lib/types.ts
lib/capture-parser.ts
tailwind.config.ts
package.json
open-oryn-phone.command
```

## How To Run Locally

Install dependencies if needed:

```bash
pnpm install
```

Run on computer:

```bash
pnpm dev
```

Open:

```txt
http://127.0.0.1:3000
```

Run for phone testing on same Wi-Fi:

```bash
pnpm dev:phone
```

Or double-click:

```txt
open-oryn-phone.command
```

That script starts the app on port `3000`, prints the phone URL, and tries to open the local browser.

## Verification Commands

```bash
pnpm build
pnpm typecheck
```

Latest verified state:

- `pnpm build` passes
- `pnpm typecheck` passes

## Current Product State

### Visual Direction

The app was redesigned away from stark black/white into a softer, more minimal, mobile-first palette:

- White/cream base
- Very soft pastel fills instead of hard card borders
- Green/mint for paid, done, money, or good status
- Blue/cyan for waiting or expected states
- Peach/orange for risk, overdue, or missing information
- Lilac/pink for AI insight, option state, soft highlights
- Rounded UI throughout
- Gradient progress bars

The primary floating Record button is intentionally black:

- Black circular button
- Larger white dot inside
- Thin orange/red/purple gradient ring around the inner dot

### Navigation

Bottom tabs:

- Radar
- Cards
- Money
- People
- Archive

### Radar

Radar is intentionally simplified.

It no longer duplicates balance, goal, or money detail. It focuses only on:

- Work-only capture
- At-risk cards
- Replies needed
- Tiny digest
- One AI insight

Goal and balance live in Money, not Radar.

### Cards

Cards now support:

- Status view
- Calendar view
- One active status at a time
- Waiting/Option/Confirmed/Done/Paid filters
- Soft pastel cards by status and risk
- Detail view with editable fields
- Suggested reply
- Mark paid
- Add follow-up
- Save to archive
- Delete raw source
- Delete card

### Money

Money is simplified:

- First screen shows `My current balance`
- Large current balance
- Gradient goal progress bar
- Remaining-to-goal text
- `Record`
- `Edit goal`
- `Show details`

Details are hidden by default to reduce first-screen complexity.

### People

People is now more like a contact list:

- Circular pastel avatars
- No heavy rectangular framed cards
- Clean contact rows
- Contact detail with summary, notes, and suggested message

### Archive

Archive keeps completed/private work history and public preview-style selected work.

## Current Example Data

The previous accounting-like examples were removed. Current demo data includes examples such as:

- Zara Ecom
- Beymen Booking
- Mavi Campaign
- Shooting Istanbul
- Creator Brand Deal
- Portfolio Shoot

Do not reintroduce old placeholder examples like Collins, LCW, CV paid, or generic accounting/payment-only language unless intentionally requested.

## Important Product Principles

1. Keep the MVP extremely simple.
2. First screen should not feel like a dashboard full of numbers.
3. Radar is for urgent work risk, not all data.
4. Money is where balance, goals, unpaid, expected, and progress live.
5. Capture is the core action.
6. The user should be able to forward/paste/speak one work message and get a useful card.
7. Avoid building a generic CRM.
8. Avoid making it feel like finance software.
9. The product should feel calm, premium, soft, and useful.
10. Design should stay mobile-first.

## What Is Still Fake / Prototype Only

- Voice recording is simulated.
- Screenshot upload is simulated.
- AI parsing is a simple local parser in `lib/capture-parser.ts`.
- Data is mock/local, not synced.
- Data persists only in browser localStorage.
- No login.
- No real team accounts.
- No GitHub integration yet.
- No backend.

## Suggested Next MVP Work

High priority:

- Improve mobile testing flow.
- Add clearer first-time onboarding in Russian/English.
- Add real language toggle or localized copy system.
- Simplify copy even more for non-technical testers.
- Add a true empty state flow for a new user with no demo cards.
- Add export/import/reset prototype data controls.
- Make Capture create more realistic cards from Russian and English text.

Product validation:

- Test with 5-10 models/creators.
- Ask them to paste a real-ish booking message.
- Watch if they understand the created card.
- Watch if they find Money without explanation.
- Watch if Radar feels useful or still too noisy.
- Ask what they would trust Oryn to remember.

Later:

- Real backend
- Auth
- Database
- AI extraction
- File/image parsing
- Notifications
- Calendar sync
- WhatsApp/Telegram/email workflows
- Agency/team mode

## GitHub Setup Recommendation

Before pushing to GitHub, keep only source files and useful docs.

Do commit:

```txt
app/
components/
lib/
outputs/
package.json
pnpm-lock.yaml
pnpm-workspace.yaml
tailwind.config.ts
tsconfig.json
postcss.config.mjs
next.config.mjs
next-env.d.ts
open-oryn-phone.command
ORYN_HANDOFF_FOR_CHATGPT_AND_GITHUB.md
.gitignore
```

Do not commit:

```txt
node_modules/
.next/
tsconfig.tsbuildinfo
work/pw-browsers/
.DS_Store
.env
```

Suggested first GitHub commands:

```bash
git init
git add .
git commit -m "Initial Oryn MVP prototype"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

After GitHub is connected, future Codex/ChatGPT work should start by reading:

1. `ORYN_HANDOFF_FOR_CHATGPT_AND_GITHUB.md`
2. `components/oryn-prototype.tsx`
3. `components/screens.tsx`
4. `components/ui.tsx`
5. `lib/mock-data.ts`
6. `lib/capture-parser.ts`

## Prompt To Send ChatGPT With This File

Use this prompt when uploading this file and/or the source zip:

```txt
You are helping continue development of Oryn MVP 0.1.

Read the attached handoff and codebase carefully. First summarize:
1. What the app currently does.
2. What the current UX/design direction is.
3. What the main files are responsible for.
4. What should not be changed accidentally.
5. What should be done next for MVP testing.

Then propose a concrete next development plan with small steps.
Do not rewrite the whole app unless necessary. Preserve the soft pastel mobile-first design direction and the simplified Radar/Money separation.
```

## Current Design Notes For Future Updates

Preserve:

- Soft pastel palette
- Rounded controls
- Minimal first-screen density
- Black Record button with inner white dot and gradient ring
- Status/calendar switch in Cards
- Hidden details in Money
- People as avatar rows

Avoid:

- Heavy black-and-white dashboard feel
- Too many stats on Radar
- Hard borders around every block
- Generic finance/accounting examples
- Reintroducing old placeholder clients
- Making Capture feel like a chatbot instead of a quick action

## Current Status

The app is ready for another design/product iteration and light human testing, assuming it is opened locally or shared through a hosted preview.

For serious outside testing, the next best step is to push to GitHub and deploy to Vercel so testers can open a normal link on their phones.
