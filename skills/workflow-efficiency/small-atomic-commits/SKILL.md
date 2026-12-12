---
name: small-atomic-commits
description: "Separate meaningful implementation milestones without fragmenting history."
---

# Small atomic commits

Separate meaningful implementation milestones without fragmenting history.

## Rules

- Keep a single coherent contract or documentation change per commit with a descriptive message.
- Stage explicit paths and verify each chunk before pushing a shared feature branch.

## Anti-pattern

Never create empty commits or one commit for every cosmetic line solely to inflate activity.

## Verify

Compare each commit diff to its message and confirm the commit can be inspected independently.

## Example

Commit the exit-code change with its tests, then add a separate adoption-guide commit.
