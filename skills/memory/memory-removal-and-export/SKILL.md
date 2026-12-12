---
name: memory-removal-and-export
description: "Make user-directed retention changes predictable and reversible only when appropriate."
---

# Memory removal and export

Make user-directed retention changes predictable and reversible only when appropriate.

## Rules

- Identify permitted records, explain export audience and remove explicitly obsolete entries.
- Check sharing and ignore rules and verify deletions with the same reader used by the agent.

## Anti-pattern

Never imply repository history is gone just because a local Markdown file was deleted.

## Verify

Test export and removal on a scratch workspace; record if external backups need separate action.

## Example

Remove a tolerated workaround from local memory after the migration and leave unrelated brand notes untouched.
