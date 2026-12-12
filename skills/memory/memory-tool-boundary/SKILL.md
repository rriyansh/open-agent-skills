---
name: memory-tool-boundary
description: "Keep portable memory independent from any model's private state or account settings."
---

# Memory tool boundary

Keep portable memory independent from any model's private state or account settings.

## Rules

- Treat MEMORY.md as local project context, not guaranteed model memory; read it only where host permissions allow.
- Require explicit consent before recording newer facts and keep reading/writing commands confined to the project.

## Anti-pattern

Never claim one tool syncs hidden memory across different cloud accounts or clients automatically.

## Verify

Verify two local sessions in the same workspace can read the same entry, without network access.

## Example

Two separate Node CLI invocations share a saved architecture note because they point to the same root.
