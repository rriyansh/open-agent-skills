---
name: brand-token-audit
description: "Map an actual brand guide to semantic design tokens."
---

# Brand token audit

Map an actual brand guide to semantic design tokens.

## Rules

- Extract approved logo treatments, accessible foreground/background pairs and typography hierarchy before replacing values.
- Name tokens by purpose rather than by appearance so a brand refresh doesn't rename components.

## Anti-pattern

Never invent a new palette because the currently deployed stylesheet is inconsistent.

## Verify

Compare header, CTA, focus state and footer against the approved reference in both themes.

## Example

Map approved dark green #07563C to action-primary and keep text-on-action independently specified.
