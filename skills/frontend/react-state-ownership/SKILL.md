---
name: react-state-ownership
description: "Choose a single source of truth for client state."
---

# React state ownership

Choose a single source of truth for client state.

## Rules

- Keep short-lived state where it belongs and derive values instead of mirroring them in effects.
- Reset dependent state when ownership keys change and cancel obsolete requests.

## Anti-pattern

Never synchronize two editable copies of the same canonical record without a conflict policy.

## Verify

Switch between project IDs during a delayed request and verify stale responses cannot overwrite current state.

## Example

An editor stores the selected layer ID and derives the layer from the document reducer.
