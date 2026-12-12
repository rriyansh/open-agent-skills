---
name: rate-limit-budgets
description: "Rate-limit fairly using explicit caller and workload budgets."
---

# Rate limit budgets

Rate-limit fairly using explicit caller and workload budgets.

## Rules

- Use verified identity and distinct budgets for cheap and expensive operations; record window/burst semantics.
- Return Retry-After where appropriate and define an outage policy for the limiter storage.

## Anti-pattern

Never use an untrusted forwarded address or one global cap as the sole fairness mechanism.

## Verify

Load-test a synthetic burst and verify one principal cannot consume another principal's budget.

## Example

Allow 60 status reads a minute but only 2 concurrent export jobs per workspace.
