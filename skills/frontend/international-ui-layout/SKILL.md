---
name: international-ui-layout
description: "Make the interface survive translation, writing direction and text expansion."
---

# International ui layout

Make the interface survive translation, writing direction and text expansion.

## Rules

- Use logical layout properties, document direction, locale-aware date/number formats and wrapping labels.
- Avoid relying on text length for breakpoints or injecting logical words into icon-only controls.

## Anti-pattern

Never translate product identifiers blindly or hardcode English date/number punctuation across locales.

## Verify

Inspect long German, RTL Arabic and narrow Japanese samples with keyboard navigation.

## Example

A price table aligns numerals with tabular figures and right-to-left interface preserves column meaning.
