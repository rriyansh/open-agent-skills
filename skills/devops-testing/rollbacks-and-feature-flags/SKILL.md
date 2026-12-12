---
name: rollbacks-and-feature-flags
description: "Make a risky rollout reversible without hiding actual failures."
---

# Rollbacks and feature flags

Make a risky rollout reversible without hiding actual failures.

## Rules

- Define default, enable scope, rollback trigger and owner before enabling a feature.
- Keep migration compatibility and monitor a meaningful error or latency signal.

## Anti-pattern

Never create a flag without cleanup ownership or say turning it off reverses destructive data changes.

## Verify

Exercise enable/disable in staging and check persisted data remains coherent.

## Example

Release the new export queue to an internal cohort with a documented stop condition.
