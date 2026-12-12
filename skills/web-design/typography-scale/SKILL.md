---
name: typography-scale
description: "Set a readable optical hierarchy across devices."
---

# Typography scale

Set a readable optical hierarchy across devices.

## Rules

- Choose headline, lead, body and metadata roles from the brief; use fluid caps with reasonable line length.
- Use real available weights and verify the declared font is the rendered one, including language fallback.

## Anti-pattern

Never shrink long translations into tiny text or set negative tracking to conceal clipping.

## Verify

Render at 320px, 200% zoom and one longer locale; highlight where a line wraps correctly.

## Example

An editorial 40px desktop H1 fluidly reaches 32px mobile and wraps a French product name without overlap.
