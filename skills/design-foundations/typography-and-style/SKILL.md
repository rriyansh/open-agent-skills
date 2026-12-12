---
name: typography-and-style
description: "Build a responsive semantic type system and choose brand-appropriate font pairings."
---

# Typography and style

## Rules

1. Inventory real strings before styling: product title, dense instructions, small labels, numbers, controls and translated content. Map five separate Material 3-inspired roles (display, headline, title, body and label) to tokens, not HTML levels. Preserve heading semantics even when an h2 looks smaller than a marketing callout. For native Apple UI use the appropriate system text styles and Dynamic Type; web typography tokens are not substitutes for native accessibility APIs.
2. One family is enough when weight, size and spacing create hierarchy. If pairing, put the expressive face on short display lines and the readable one on prose and controls; check comparable x-heights, letter shapes, numerals, punctuation and script support. Prefer sturdy upright styles for an executive brief; reserve deliberate expressive treatments for the approved brand. Avoid decorative faces, thin body weights and letter spacing that breaks joined scripts. Use monospace for code; use tabular figures for changing numbers instead of forcing an unrelated family throughout.
3. Write a token sheet: family and script fallbacks, size range, weight, unitless line height, tracking and column measure. Starting web values, not standards: body 1–1.125rem at 1.5–1.65 leading; display from 2rem mobile to 3–4rem wide as the copy permits. Use rem-based bounds and only a mild fluid term. Start around 55–75 characters for Latin prose, then check other scripts and narrow screens rather than enforcing that measure universally.
4. Use logical margins, padding and alignment; let labels wrap and let `min-inline-size: 0` grid children shrink. Use native bidi handling, appropriate `lang`, and `dir=auto` on mixed user-supplied text where applicable. Reserve deliberate compression for density and preserve the most important text. Match fallbacks where practical so fonts loading late do not move layout; ship only licensed formats and used weights. If using metric overrides, measure the actual pair and test fallback rendering before committing them.
5. Treat 200% text resizing, reflow and text spacing as independent tests. Under WCAG 2.2 SC 1.4.12, verify no lost content or function when line height is 1.5×, paragraph spacing 2×, letter spacing 0.12× and word spacing 0.16× the font size where applicable; these are override stress values, not required default styling.

## Anti-pattern

Do not pick type from a hero screenshot, lock the scale to viewport units, clip essential labels with ellipses, or override a user’s zoom settings to preserve layout.

## Verify

Check 320px width, 200% text resizing, 400% desktop zoom/reflow, longest translated copy, an RTL script, numerals in a table, and loading with the webfont blocked. Check focus indicators, text contrast, labels and heading outline separately. Capture the screen with default and stressed text metrics; report which scripts and devices were actually checked.

## Example

A developer docs site uses one sans family with a 16px/24px body token, 32–48px fluid display, and an independent 14px interface label. A 65ch prose container remains readable, but the code-example frame scrolls locally. The Arabic locale uses a script-appropriate fallback and right-to-left flow; headings inherit semantic order instead of being visually reordered.

## Primary references

- [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- [Material 3 typography](https://m3.material.io/styles/typography/applying-type)
- [WCAG 2.2 text spacing](https://www.w3.org/TR/WCAG22/#text-spacing)
