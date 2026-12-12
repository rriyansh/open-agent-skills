---
name: scope-aware-automation
description: "Automate repeated verification without taking more permission than granted."
---

# Scope aware automation

Automate repeated verification without taking more permission than granted.

## Rules

- Define trigger, eligible objects, stop condition and user-notification criteria.
- Use read-only checks by default unless the owner authorized a specific bounded mutation.

## Anti-pattern

Never turn a status watch into automatic external communication or unaudited code changes.

## Verify

Simulate unchanged, actionable and stop outcomes with the exact target and audience.

## Example

A follow-up checks the named PR once, reports a new actionable review and never merges automatically.
