---
name: accessible-component-review
description: "Review an actual button, dialog or menu through interaction and semantics."
---

# Accessible component review

Review an actual button, dialog or menu through interaction and semantics.

## Rules

- Start from native controls; name them programmatically and maintain visible focus order.
- Ensure Escape, tab behavior and focus return for dialog interactions and expose errors near controls.

## Anti-pattern

Never add button semantics to a div without implementing all supported keyboard behavior.

## Verify

Complete the workflow without a mouse and inspect the accessibility tree for names and states.

## Example

An export modal focuses its title, rejects invalid settings inline and returns focus to Export on close.
