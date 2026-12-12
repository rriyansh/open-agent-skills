---
name: canvas-frame-time
description: "Synchronize animation previews to elapsed time and deterministic render clocks."
---

# Canvas frame time

Synchronize animation previews to elapsed time and deterministic render clocks.

## Rules

- Use a monotonic timestamp and document units; isolate preview wall clock from export frame index.
- Pause background rendering and respect reduced-motion preferences without losing inspectability.

## Anti-pattern

Never assume requestAnimationFrame runs at 60Hz or sample a clock once for all export frames.

## Verify

Compare frame 0 and one-second frames across 30/60fps export fixtures.

## Example

Export frame 30 at one second in a 30fps render; scrub to the same timeline position in preview.
