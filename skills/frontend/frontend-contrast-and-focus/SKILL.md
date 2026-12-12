---
name: frontend-contrast-and-focus
description: "Validate custom styles without losing interaction affordances."
---

# Frontend contrast and focus

Validate custom styles without losing interaction affordances.

## Rules

- Test contrast for normal text, muted metadata, disabled presentation and focus indicators in real themes.
- Use more than color for required change or error, and preserve native focus unless replaced intentionally.

## Anti-pattern

Never remove all outlines as a global CSS rule without equally visible keyboard focus.

## Verify

Navigate the main workflow by keyboard in each theme and inspect focus at each step.

## Example

Apply focus-visible ring and reported errors next to the Export settings fields.
