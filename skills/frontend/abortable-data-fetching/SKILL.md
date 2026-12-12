---
name: abortable-data-fetching
description: "Avoid stale results and resource leaks when asynchronous UI work changes."
---

# Abortable data fetching

Avoid stale results and resource leaks when asynchronous UI work changes.

## Rules

- Use AbortController or equivalent and a monotonic request identity for race-sensitive transitions.
- Differentiate cancelled requests from actual failures and avoid releasing resources still used by the current request.

## Anti-pattern

Never let a late result replace a newer selection or classify cancellation as an error popup.

## Verify

Change selection twice while the first request is artificially delayed; verify only latest results appear.

## Example

A project browser stops loading old logs when the selected commit changes.
