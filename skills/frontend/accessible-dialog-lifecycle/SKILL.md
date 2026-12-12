---
name: accessible-dialog-lifecycle
description: "Maintain focus, escape and announcement semantics in dialogs."
---

# Accessible dialog lifecycle

Maintain focus, escape and announcement semantics in dialogs.

## Rules

- Open a labeled native or framework dialog and deliberately assign initial focus based on task importance.
- Restore focus to a still-valid invoker and prevent background interactions while modal.

## Anti-pattern

Never create a visual-only overlay with hidden content still tabbable.

## Verify

Tab through the dialog, close with Escape and re-open after button removal.

## Example

A provider key settings dialog puts focus on the label or key field and returns focus to Settings.
