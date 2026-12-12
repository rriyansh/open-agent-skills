---
name: frontend-ui
description: Build responsive, accessible interfaces with brand-appropriate type, stable layout and understandable state ownership.
---

# Frontend UI

Confirm the audience and task, then inspect the real content and smallest supported viewport. Start from useful reading order, not desktop decoration. For B2B, default to upright authoritative type, exact brand colors or restrained neutrals, and minimal motion. For a consumer brand, consider an expressive display face and crafted details, but keep body contrast, reading time and actions clear.

## Design and implementation

- Use semantic landmarks and native controls before inventing components. Give fields, icons, dialogs and asynchronous status meaningful accessible names; keep focus visible and return it to the invoker when a transient surface closes.
- Design fluid grids with explicit min/max bounds, partial-word wrapping safeguards, stable sizing and logical spacing. Reserve dimensions for images, posters and asynchronous results; plan the empty, pending, error and success states before shipping. Treat zero layout shift as a target to measure, not a placeholder claim.
- Keep independent UI state separate from persisted data. Derive values instead of mirroring them. Validate wire responses at boundaries, cancel obsolete requests and protect state from stale responses. Avoid global state if a local owner is clearer.
- Load fonts and artwork with useful fallbacks. Test actual typography weights, translated copy and reduced motion; do not trade away semantics or contrast for pixel matching.

## Never

Never hide overflow as a substitute for fixing layout, make the whole page jump on a result, or style an unlabeled div as a keyboard-inaccessible button. Don't invent a gradient or italic headline that contradicts the brief.

## Verify

Test representative narrow, wide and intermediate viewports, 200% zoom, keyboard-only completion, slow request and language expansion. Record measured layout instability from the actual page if claiming an improvement.

## Example

A B2B processing screen uses black text on white, upright Inter and one named primary action. The results region reserves height, exposes a status update and retains the previous project until the new response validates. A café uses a display face for its menu heading while keeping prices and booking controls in a readable body style.
