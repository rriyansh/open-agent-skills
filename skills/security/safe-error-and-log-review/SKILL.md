---
name: safe-error-and-log-review
description: "Return useful diagnostics without exposing private data or internal secrets."
---

# Safe error and log review

Return useful diagnostics without exposing private data or internal secrets.

## Rules

- Separate user-facing error classes from private diagnostic events; adopt allowlisted structured fields.
- Correlate requests with a random event ID and define retention for sensitive environments.

## Anti-pattern

Never dump raw requests, authorization headers or uploaded content into operational logs.

## Verify

Run a synthetic provider error containing a dummy secret and confirm neither output nor logs reveal it.

## Example

A callback returns 'upstream temporarily unavailable' with a trace ID while internal logs retain the retry class.
