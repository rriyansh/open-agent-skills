---
name: reproducible-ci-matrix
description: "Prove supported versions on actual CI runners without excessive runtime."
---

# Reproducible ci matrix

Prove supported versions on actual CI runners without excessive runtime.

## Rules

- Select versions and operating systems from the supported contract; pin runner dependencies and action references responsibly.
- Keep critical tests mandatory and separate genuine expensive integration tests with documented triggers.

## Anti-pattern

Never label compatibility passing when a required job was skipped or ran against another revision.

## Verify

Read job-level pass, skip and failure states for each platform on the exact commit.

## Example

Test Linux across oldest and newest Python, plus macOS and Windows with one representative version.
