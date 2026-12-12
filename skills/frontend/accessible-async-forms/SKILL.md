---
name: accessible-async-forms
description: "Provide accessible validation and submission states with real server outcomes."
---

# Accessible async forms

Provide accessible validation and submission states with real server outcomes.

## Rules

- Keep snap-back validation and errors adjacent to named fields; preserve entered data on recoverable failures.
- Disable or guard duplicate submits and advertise progress without moving focus unnecessarily.

## Anti-pattern

Never show success before durable confirmation or use placeholder text as the only label.

## Verify

Submit invalid, blocked, retry and slow-success fixture responses by keyboard.

## Example

A contact form keeps values after a server validation error and focuses the first errored field on submit.
