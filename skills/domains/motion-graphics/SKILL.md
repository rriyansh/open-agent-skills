---
name: motion-graphics
description: Direct and verify kinetic typography, disciplined timelines, accessible motion and deterministic exports.
---

# Motion graphics

Start with the audience, delivery format and one message. Write a beat sheet before choosing effects: time in seconds, text hierarchy, visual handoff, pause long enough to read, and optional sound cue. Make the central message clear with audio muted.

## Design and implementation

- Use a short, confident move when a word enters and a longer hold when comprehension matters. Apply spring response to attention and position, not to text the viewer is trying to finish reading. Keep axis, damping, mass, stiffness and initial velocity explicit in the project. Use cubic Bézier curves when art direction needs a predictable stop; record the control points rather than “smooth.”
- Choose SVG for scalable diagrams and shapes, CSS transforms for small DOM scenes, Canvas for many raster primitives, and WebGL for effects that justify a dedicated GPU pipeline. Check composition and font fallback at the rendered resolution. Measure frame times on the target device; 60 fps leaves roughly 16.7 ms per frame, but do not claim that rate without observing it.
- Drive preview from elapsed time and export from integer frame index: at frame n and F fps, evaluate time n/F. Specify start, end and frame-count conventions consistently. Explicitly await fonts and media, constrain resolution/frames by real platform limits, and keep the last valid preview when an edit fails.
- Preserve legibility against the actual moving background. Send meaning through text/shape as well as color; offer a reduced-motion experience with equivalent content and allow pause where appropriate. Treat uploaded references as inspiration, not a license to copy protected footage or branding.

## Never

Never time exports with wall-clock sleeps, claim every codec works because one browser decoded it, or use a full-screen motion effect to hide unreadable text. Don't stream a generated script into an executable editor; feed constrained scene data into the approved renderer.

## Verify

Scrub start, a midpoint and final frame. Export a one-second fixture at supported frame rates; count decoded frames, check reported size/color/audio metadata, and verify the same midpoint scene in preview. Measure the actual target preview and review reduced-motion plus muted playback.

## Example

An 18-second launch moves from “Meet Ledger” to a short live problem clip, then a three-beat product demonstration and a two-second CTA. The product name gets one damped translation; captions settle before the product proof enters. At 30 fps, verify frame 180 is six seconds from zero and carries the same content as the six-second preview.
