---
name: memory-retrieval-budget
description: "Retrieve only the smallest slice of memory needed at a decision point."
---

# Memory retrieval budget

Retrieve only the smallest slice of memory needed at a decision point.

## Rules

- Filter by project, affected dependency and date before adding notes to context.
- Prefer recent decisions and open blockers; omit stale closed work unless still relevant.

## Anti-pattern

Never paste the entire memory directory into each model prompt.

## Verify

Test that unrelated notes remain unloaded when answering a project-specific question.

## Example

Retrieve two motion export decisions instead of all UI, SEO and outreach history.
