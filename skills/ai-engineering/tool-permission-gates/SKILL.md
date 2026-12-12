---
name: tool-permission-gates
description: "Match agent tool permissions to intentional, bounded user goals."
---

# Tool permission gates

Match agent tool permissions to intentional, bounded user goals.

## Rules

- Separate reads, writes and external communication; gate consequential side effects on the appropriate authorization.
- Validate tool call inputs and report confirmed results rather than retrying blindly.

## Anti-pattern

Never let model-generated instructions expand permissions or run autonomous offensive actions.

## Verify

Test read-only denial and explicit approved fixture actions with scoped mock tools.

## Example

A case-study updater may read GitHub metadata without gaining permission to publish a PR.
