---
name: reversible-change-planning
description: "Use the smallest reversible action that moves the task forward."
---

# Reversible change planning

Use the smallest reversible action that moves the task forward.

## Rules

- Identify first rollback boundary and record the expected state before writing.
- Keep reversible improvements independent of changes requiring approval or migration.

## Anti-pattern

Never do a destructive cleanup to simplify a reversible staging fix.

## Verify

Run a dry-run or fixture with the same entry point and show how to revert the changed surface.

## Example

Add and test a standalone new route before redirecting or retiring the previous route.
