---
name: editor-history-and-undo
description: "Make edits reversible without losing valid preview state."
---

# Editor history and undo

Make edits reversible without losing valid preview state.

## Rules

- Separate transient input text from validated document state; commit meaningful changes into history.
- Group continuous gestures and preserve an undo checkpoint across import or format change.

## Anti-pattern

Never add each keystroke of an IME composition as a separate destructive document event.

## Verify

Exercise edit, invalid draft, undo/redo, export, and keyboard shortcuts with fixture projects.

## Example

Typing incomplete JSON shows validation while the last valid animation remains visible.
