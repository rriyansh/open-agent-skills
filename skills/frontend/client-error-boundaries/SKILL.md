---
name: client-error-boundaries
description: "Keep recoverable component failures from blanking the application."
---

# Client error boundaries

Keep recoverable component failures from blanking the application.

## Rules

- Add boundaries at coherent route or widget scopes and supply a retry that does not destroy unsaved work.
- Keep a safe fallback and label whether the behavior is recoverable or requires reload.

## Anti-pattern

Never swallow errors globally or expose full logs to users by default.

## Verify

Inject a deliberate application fixture error in a noncritical widget and verify neighboring features still work.

## Example

If the chart fails to render, the tabular results and download remain available.
