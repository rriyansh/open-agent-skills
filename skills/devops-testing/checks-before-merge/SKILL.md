---
name: checks-before-merge
description: "Make merge decisions from review quality, exact checks and repository policy."
---

# Checks before merge

Make merge decisions from review quality, exact checks and repository policy.

## Rules

- Confirm head SHA, required review status, latest base and merge strategy.
- Resolve flakiness or document an accepted issue under the repository's authority before relaxing a gate.

## Anti-pattern

Never bypass a failed required check merely because a local run passed.

## Verify

Verify merged SHA and main CI and distinguish merge completion from deployed status.

## Example

Record a green PR build and exact merge commit before starting a tag release.
