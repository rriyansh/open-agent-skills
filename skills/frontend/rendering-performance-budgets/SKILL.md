---
name: rendering-performance-budgets
description: "Measure actual frontend hot spots before optimizing."
---

# Rendering performance budgets

Measure actual frontend hot spots before optimizing.

## Rules

- Profile the real scenario, distinguish scripting, layout, paint and network, and set an honest budget.
- Reduce rendering work before adding broad caches; verify memoization preserves correctness.

## Anti-pattern

Never promise 60fps based on source structure or compare mismatched device conditions.

## Verify

Collect a trace of the same interaction before and after under documented conditions.

## Example

Virtualize a long log list and check keyboard reading and scroll position after updates.
