---
name: observability-signal-selection
description: "Choose measurements that support operational decisions without collecting too much data."
---

# Observability signal selection

Choose measurements that support operational decisions without collecting too much data.

## Rules

- Track symptoms users feel and a small set of causal measurements with bounded cardinality.
- Add predictable sampling, retention and redaction rules before adding payload diagnostics.

## Anti-pattern

Never put secrets, raw prompts or unbounded user IDs into metrics tags.

## Verify

Trigger known synthetic success and failure events and check dashboards can distinguish them.

## Example

Export jobs record queued time, wall-clock duration and error code without logging project media.
