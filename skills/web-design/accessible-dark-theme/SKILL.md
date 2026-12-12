---
name: accessible-dark-theme
description: "Use a dark UI that maintains contrast and state hierarchy."
---

# Accessible dark theme

Use a dark UI that maintains contrast and state hierarchy.

## Rules

- Select semantic surface, text, focus and error colors; test every pair on its actual background.
- Make focus, selection and errors legible with more than color alone.

## Anti-pattern

Never rely on dimmed gray text or thin borders as the sole indication of an interactive state.

## Verify

Measure WCAG contrast for body, labels and focus states; inspect forced-color mode.

## Example

A charcoal docs site uses an underline on the selected tab plus high-contrast focus and an icon for warning.
