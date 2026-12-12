---
name: motion-accessibility
description: "Make animation support comprehension without imposing movement."
---

# Motion accessibility

Make animation support comprehension without imposing movement.

## Rules

- Use motion only to explain an actual state transition; keep the important content visible when motion is disabled.
- Honor prefers-reduced-motion and provide a way to pause lasting movement where applicable.

## Anti-pattern

Never hide a CTA until a decorative entrance completes or animate attention indefinitely by default.

## Verify

Inspect keyboard focus during transitions and verify all content in reduced-motion mode.

## Example

A project tech diagram replaces looping arrows with static directional marks when motion is reduced.
