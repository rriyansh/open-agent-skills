---
name: architecture-decision-notes
description: "Preserve architecture decisions and their tradeoffs across sessions."
---

# Architecture decision notes

Preserve architecture decisions and their tradeoffs across sessions.

## Rules

- Record context, decision, rationale, alternatives and a revisit trigger in a short entry.
- Link to a verified revision or ADR rather than copying an entire discussion.

## Anti-pattern

Never treat a speculative idea or rejected option as an approved constraint.

## Verify

Read the entry independently and confirm that the reason remains tied to the decision.

## Example

Keep SQLite for an offline prototype until concurrent writer needs are measured.
