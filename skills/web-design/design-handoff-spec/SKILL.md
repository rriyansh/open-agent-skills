---
name: design-handoff-spec
description: "Turn a design decision into a buildable responsive specification."
---

# Design handoff spec

Turn a design decision into a buildable responsive specification.

## Rules

- List components, tokens, content constraints, states and asset provenance; annotate only behavior not obvious from visuals.
- Give adaptive rules for narrow screens and explicit reduced-motion alternatives.

## Anti-pattern

Never hand off only a screenshot or bake critical text into an image.

## Verify

Verify three sample states against the implementation, including a failed state and a narrow viewport.

## Example

A pricing spec defines billing switch semantics, empty state, min column width and CTA focus behavior.
