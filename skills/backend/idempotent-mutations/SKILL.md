---
name: idempotent-mutations
description: "Let retries avoid duplicate side effects."
---

# Idempotent mutations

Let retries avoid duplicate side effects.

## Rules

- Scope a unique idempotency key to caller and operation; bind it to a canonical request fingerprint.
- Store durable result state and specify retention and conflict behavior.

## Anti-pattern

Never generate a fresh key on behalf of each retry or accept the same key for incompatible payloads.

## Verify

Send concurrent equivalent requests and replay one with a different quantity; inspect retained responses.

## Example

A shipment API returns the first receipt for identical retries and 409 for reused mismatched payloads.
