---
name: bounded-file-reading
description: "Limit source reading to evidence needed to make an engineering decision."
---

# Bounded file reading

Limit source reading to evidence needed to make an engineering decision.

## Rules

- Start with route entry, failing symbols and test logs; use a search before opening full files.
- Read contracts, imports and adjacent tests only as far as they can change the diagnosis.

## Anti-pattern

Never copy full unchanged sources into a reply or load unrelated personal files for convenience.

## Verify

Report which few modules established the cause and which evidence would justify expanding scope.

## Example

Read the failing test and status handler before searching a monorepo's visual components.
