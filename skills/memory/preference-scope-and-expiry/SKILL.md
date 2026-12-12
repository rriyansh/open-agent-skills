---
name: preference-scope-and-expiry
description: "Keep recurring preferences from leaking across contexts or time."
---

# Preference scope and expiry

Keep recurring preferences from leaking across contexts or time.

## Rules

- Store who provided the preference, where it applies, and when to revisit it.
- Prefer the latest instruction made for the situation and keep dated exceptions narrow.

## Anti-pattern

Never apply a private chat preference in a public message or turn a one-time instruction into a global default.

## Verify

Test a conflicting current instruction and confirm it overrides the historical entry.

## Example

A short-deck preference applies only to the weekly report until the owner says otherwise.
