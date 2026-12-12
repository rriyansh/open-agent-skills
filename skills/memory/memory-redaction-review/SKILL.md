---
name: memory-redaction-review
description: "Review what leaves the project-local boundary before sharing memory."
---

# Memory redaction review

Review what leaves the project-local boundary before sharing memory.

## Rules

- Treat exports and patches as disclosure surfaces; check audience and file history before copying notes.
- Redact or omit private facts and credentials; refuse to move incomplete deidentified content blindly.

## Anti-pattern

Never publish project memory by including it in a broad git add or unreviewed backup.

## Verify

Inspect staged changes and version history for the memory paths before a public push.

## Example

Exclude local playbook decisions from a public example branch and share only a reviewed summary.
