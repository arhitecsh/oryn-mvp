# Data Model

## Current data model

The current model exists in TypeScript and local state.

Primary entities:

- WorkItem
- Person
- MoneyRecord
- MoneySnapshot
- FollowUp
- PortfolioItem
- CapturePayload
- MvpMetrics

## WorkItem

Represents a job, option, booking, shoot, campaign, or client work loop.

Important fields:

- title
- type
- segment
- client
- personId
- status
- date
- time
- rate
- gross
- net
- currency
- location
- usage
- risks
- missingFields
- nextActions
- paymentStatus
- followUpDate
- confidence
- sourceChannel
- sourceSnippet
- notes

## MoneyRecord

Represents a payment or money loop.

Important fields:

- label
- amount
- status
- detail

## MoneySnapshot

Represents high-level money state.

Important fields:

- currentBalance
- monthlyTarget
- confirmed
- expected
- pending
- paid
- overdue

## Person

Represents a contact.

Important fields:

- name
- role
- company
- category
- lastInteraction
- openLoops
- moneyConnected
- status
- notes
- suggestedMessage

## FollowUp

Represents an action loop.

Important fields:

- label
- target
- due
- status

## PortfolioItem

Represents private/public archive work.

Important fields:

- title
- client
- type
- selected
- date

## Future database direction

If/when backend is added, likely tables:

- users
- captures
- work_items
- money_records
- people
- follow_ups
- archive_items
- parser_runs

Important production rule:

Always preserve raw captured input.

Never rely only on AI-parsed structured output.
