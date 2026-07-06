# AI Logic

## Current state

There is no real AI integration yet.

The current app uses a local parser in:

lib/capture-parser.ts

This is acceptable for prototype testing.

## Current capture goal

The user enters a messy work message.

Example:

"Beymen confirmed three days, 420 per day, call time still missing, remind me to ask usage tomorrow."

ORYN should create:

- work card
- client
- date/time if available
- money if available
- missing fields
- next actions
- follow-up
- payment loop when needed

## Future AI parser goal

Convert natural language into structured data.

Expected output shape:

```json
{
  "capture_type": "work",
  "raw_text": "Beymen confirmed three days, 420 per day, call time still missing.",
  "work_items": [
    {
      "client": "Beymen",
      "status": "Confirmed",
      "gross": 1260,
      "currency": "USD",
      "missing_fields": ["Call time", "Usage"],
      "next_actions": ["Ask call time and usage"]
    }
  ],
  "money_records": [
    {
      "label": "Beymen",
      "amount": 1260,
      "status": "Expected"
    }
  ],
  "follow_ups": [
    {
      "label": "Ask Beymen call time and usage",
      "due": "Tomorrow"
    }
  ]
}
```

## Parser principles

- Preserve raw input.
- Return structured data.
- Do not invent missing values.
- Mark uncertainty.
- Extract missing fields.
- Extract next action.
- Extract money when present.
- Handle Russian and English.
- Never break logging if parsing fails.

## Important product stance

AI should be an action layer, not a chat layer.

It should help the user:

- detect missing terms
- draft replies
- update status
- calculate expected income
- remember follow-ups
- reduce lost work
