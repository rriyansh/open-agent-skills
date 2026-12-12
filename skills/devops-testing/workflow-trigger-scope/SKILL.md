---
name: workflow-trigger-scope
description: "Trigger CI and publication only for the intended changes and refs."
---

# Workflow trigger scope

Trigger CI and publication only for the intended changes and refs.

## Rules

- Separate pull-request verification from protected push/tag release stages.
- Use narrow permissions and understand fork semantics before handling external contributions.

## Anti-pattern

Never run untrusted contributor code in a privileged release context.

## Verify

Check representative trigger cases including a fork PR, main push and tag.

## Example

A public testing repo verifies every PR but only publishes artifacts from protected version tags.
