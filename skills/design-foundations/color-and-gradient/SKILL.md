---
name: color-and-gradient
description: "Design accessible brand color roles, gradient stops, and composited surfaces across themes."
---

# Color and gradient

## Rules

1. Record approved brand colors, audience, and theme modes. Map primitives to semantic pairs: surface/on-surface, primary/on-primary, primary-container/on-primary-container, error/on-error, outline and focus. Specify default, hover, pressed, disabled, selected and error states. Do not confuse a decorative brand swatch with a readable foreground. Use neutral surfaces for dense content; reserve accent for action and emphasis.
2. If there is no established composition, try **60/30/10** (dominant field / supporting surfaces / accent) as a house starting heuristic, not a standard, accessibility rule, or pixel quota. Meaning and contrast beat the ratio. Error, success and selection need labels, shapes or another independent cue.
3. Treat gradients as a controlled surface: choose an angle, stops, interpolation and a purpose. For a perceptually more even blend, try `linear-gradient(145deg in oklab, #18142b 0%, #24324d 100%)` with a preceding solid background and conventional gradient fallback. OKLab blends on Cartesian coordinates; use OKLCH only when you intend the hue route, and choose that route explicitly when it matters. Inspect gamut clipping on an sRGB display; do not infer contrast from OKLab lightness.
4. On gradients, imagery, blur or alpha overlays, assess actual composited foreground and background throughout the text/control footprint, not just endpoint swatches. Repeat when the content moves or wraps. If the worst case cannot be bounded, give the content an opaque surface or a scrim you can verify for all allowed assets. Use native materials by role on Apple platforms; on the web supply an opaque fallback and avoid blur behind long-form copy.
5. WCAG 2.2 text contrast: **AA 4.5:1** normal and **3:1** large; **AAA 7:1** normal and **4.5:1** large. Large means at least 18pt regular or 14pt bold (24 CSS px or about 18.67 CSS px respectively). Separately, SC 1.4.11 AA requires **3:1 against adjacent colors** for required visual component/state cues and graphical parts needed for understanding, subject to its exceptions. A swatch or contrast checker does not certify whole-page accessibility.

## Anti-pattern

Do not average contrast across a gradient, round failed ratios up, put white text over arbitrary brand pink, or use glass that only works on a frozen screenshot.

## Verify

Record foreground, resolved background, viewport, theme and worst ratio. Inspect both desktop and narrow wraps, all control states, focus, dark/light and forced colors. Check real image and loading fallbacks. Use an automated probe for flat surfaces, plus manual samples across gradient and image regions; document untested variants.

## Example

A campaign hero uses a purple-to-blue gradient for atmosphere. The headline sits on solid #14213D in #FFFFFF; muted descriptive copy remains on that surface. A selected plan has an accent boundary and explicit Selected label. If an extra gradient stop fails the documented contrast probe, keep the gradient behind the illustration and preserve the solid text backing.

## Primary references

- [WCAG 2.2: minimum, enhanced and non-text contrast](https://www.w3.org/TR/WCAG22/#contrast-minimum)
- [CSS Color 4: interpolation](https://www.w3.org/TR/css-color-4/#interpolation)
- [Material 3 color roles](https://m3.material.io/styles/color/the-color-system/)
- [Apple HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
