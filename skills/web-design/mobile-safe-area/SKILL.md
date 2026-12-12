---
name: mobile-safe-area
description: "Make mobile content fit around device insets and browser chrome."
---

# Mobile safe area

Make mobile content fit around device insets and browser chrome.

## Rules

- Paint the page background on the root and use safe-area insets for fixed bars and actionable content.
- Prefer viewport units with an appropriate fallback and avoid minimum viewport sizes that block scroll.

## Anti-pattern

Never draw fake system status bars over real controls or assume every phone has the same notch.

## Verify

Check portrait and landscape on real or emulated mobile, including keyboard open and URL bar partly collapsed.

## Example

Add env(safe-area-inset-bottom) to a floating dock without moving it into the home indicator.
