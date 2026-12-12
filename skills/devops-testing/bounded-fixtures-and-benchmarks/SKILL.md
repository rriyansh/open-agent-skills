---
name: bounded-fixtures-and-benchmarks
description: "Measure a meaningful scenario without claiming untested production throughput."
---

# Bounded fixtures and benchmarks

Measure a meaningful scenario without claiming untested production throughput.

## Rules

- State dataset, environment, warm-up, repeats and what the number includes.
- Compare same workload and output quality; report median and range where helpful.

## Anti-pattern

Never treat a single synthetic timing as a guaranteed real-world latency or choose only the best run.

## Verify

Repeat representative fixture runs locally and check memory/time boundaries in CI where feasible.

## Example

Measure a deterministic 250-operation schema compile separately from network inference and package install.
