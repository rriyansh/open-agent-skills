---
name: exact-head-ci-verification
description: "Merge only the revision whose actual checks you verified."
---

# Exact head ci verification

Merge only the revision whose actual checks you verified.

## Rules

- Record branch, head SHA, required checks and fresh statuses before merging.
- Rerun or inspect a new check when code changes; distinguish environment failures from assertions.

## Anti-pattern

Never treat a green result on the previous revision as permission to merge a new one.

## Verify

Compare check-run SHA to current PR head and verify post-merge main CI separately.

## Example

A refreshed PR head waits for Windows and Linux checks after the fix even if old checks were green.
