---
name: model-fallback-observability
description: "Keep experience useful when a model fails, without obscuring where answers came from."
---

# Model fallback observability

Keep experience useful when a model fails, without obscuring where answers came from.

## Rules

- Offer a deterministic or local alternative and expose which path produced the result.
- Distinguish retryable provider failures from invalid credentials and unsupported requests.

## Anti-pattern

Never silently send local-only content to a cloud fallback or invent a live provider response.

## Verify

Test unavailable, unauthorized, unexpected output and explicit user-selected fallback states.

## Example

A preset animation generates locally after cloud failure and displays a clear preset name rather than model name.
