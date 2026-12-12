---
name: minimal-diff
description: "Fix the root cause without rewriting neighboring working code."
---

# Minimal diff

Fix the root cause without rewriting neighboring working code.

## Rules

- Identify the failing behavior, exact entry point and smallest contract-preserving change.
- Review the diff for formatting churn, lockfile edits and unrelated renames before staging.

## Anti-pattern

Never expand a one-line defect into an unrequested framework migration.

## Verify

Confirm changed files are necessary and run the focused regression plus checks on the touched path.

## Example

Fix the date parser's quoted timezone branch without reformatting the rest of the parser.
