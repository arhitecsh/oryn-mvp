# Test Plan

## Technical checks

Run:

```bash
pnpm install
pnpm build
pnpm typecheck
pnpm dev
```

Phone test:

```bash
pnpm dev:phone
```

Then open the phone URL on the same Wi-Fi.

## Manual UX tests

### Test 1 — Landing

Expected:

- user understands product in under 10 seconds
- CTA is clear
- app does not feel like finance software

### Test 2 — Onboarding

Expected:

- user can choose role
- role labels make sense
- user reaches app without confusion

### Test 3 — Capture work message

Input example:

"Beymen option tomorrow 11:30, 420 per day, location and usage not clear."

Expected:

- card created
- client detected
- money detected if possible
- missing fields shown
- follow-up added

### Test 4 — Capture Russian message

Input example:

"Беймен опшен на вторник, ставка 420 в день, локация и usage пока непонятны."

Expected:

- card created
- app does not break
- missing fields are still useful
- parser can improve later if imperfect

### Test 5 — Money screen

Expected:

- user finds balance and goal without explanation
- details can stay hidden
- unpaid/expected state is understandable

### Test 6 — Cards screen

Expected:

- user understands statuses
- user can open detail
- user can mark paid
- user can add follow-up

### Test 7 — People screen

Expected:

- feels like contact memory
- suggested message is understandable

### Test 8 — Reset/demo flow

Expected:

- user can reset prototype data
- tester can restart cleanly

## User testing script

Test with 5-10 people.

Ask:

1. What do you think this app does?
2. Paste or invent a booking/work message.
3. What card did it create?
4. What is missing?
5. Where would you check money?
6. Would you trust it to remember work details?
7. What would you pay for this if it saved you one missed payment or booking?
8. What feels confusing?
9. What feels unnecessary?

## MVP validation criteria

Strong signal:

- user understands Capture without long explanation
- user sees value in job cards
- user cares about payment/follow-up tracking
- user asks to use it with real WhatsApp/Telegram/email messages

Weak signal:

- user treats it as another notes app
- user cannot understand Radar
- user does not care about Cards
- user sees Money as irrelevant or too manual
