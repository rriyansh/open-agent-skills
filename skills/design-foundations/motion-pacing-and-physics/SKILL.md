---
name: motion-pacing-and-physics
description: "Specify readable scene pacing and tune interruptible motion with springs or time-based easing."
---

# Motion pacing and physics

## Rules

1. Annotate each transition with an intent: input feedback, relationship/origin, orientation, or narrative. Delete motion that serves none. Design the static experience first and make previews silent by default with explicit controls when applicable. Do not hide important instructions in an animation.
2. Starter ranges for a calm house style, not Apple, WCAG or physics standards: 100–200ms for input feedback, 180–350ms for common UI transitions, 350–600ms for an intentional scene change, and roughly 25–60ms stagger per element in a short sequence. Cap the aggregate stagger rather than multiplying delay across an entire list. Keep input acknowledgment immediate; use movement distance, device and task frequency to tune the range.
3. Use an editorial beat sheet: reveal, settle, read, transition. Separate settling time from readable dwell, and allow enough dwell for the longest translated line or real narration. Test dense copy with a reader; do not treat the animation duration or a fixed words-per-minute figure as proof. Allow long or automatic editorial motion to be paused or replayed; let interactive users skip it.
4. Use a time-based tween for marks that must hit narration or edit points. In GSAP sequence explicit labels and deliberate ease curves; simulated elastic easing is not interchangeable with a physics spring that carries velocity. Use Motion's physics spring with mass, stiffness and damping for interruptible UI, keeping notes on measured settling and overshoot. Larger stiffness tends to accelerate response, more damping reduces oscillation, and higher mass with equal coefficients responds more slowly. Start a positional test at mass 1, stiffness 250, damping 32 (near the idealized critical damping threshold), then tune from video and interaction. Do not mix physics controls with Motion duration/bounce assumptions; choose the documented mode. Avoid visible oscillation on text, click targets and focus-critical changes.
5. Prefer transforms/opacity for transient motion, without assuming compositor promotion or a fixed FPS. Repeated previews should idle when hidden or off-screen. Under reduced motion, remove parallax, large zoom/travel, and decorative repeats; retain meaning with an instant state update or subtle fade if appropriate. Provide play/pause, stop or hide for auto-starting motion alongside other content when WCAG 2.2 SC 2.2.2 applies. Never rely on `animationend` to enable critical actions; cancellation and no-motion paths must settle interaction state.

## Anti-pattern

Do not stack infinite loops, let text translate during its reading hold, animate expensive layout on every frame without measurement, or let a second tap restart an animation from the wrong position.

## Verify

Check keyboard/focus, fast reversal and repeat taps, reduced motion, hidden documents, maximum text expansion, and live playback under device throttling. Verify the static states first and report measured frame traces only for the devices actually checked. Inspect the timing markers against narration and the pause/replay keyboard path separately.

## Example

A preview button immediately adopts a pressed state; the panel uses a near-critically damped positional spring and reverses from its current value when dismissed mid-flight. A product demo cuts to a three-line slide, lets it settle, then holds long enough for the translated read-through before a labelled transition. In reduced-motion mode the panel opens instantly and the demo offers a static summary and on-demand playback.

## Primary references

- [Apple HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- [Motion transition and spring reference](https://motion.dev/docs/react-transitions)
- [GSAP easing reference](https://gsap.com/docs/v3/Eases/)
- [WCAG 2.2 Pause, Stop, Hide](https://www.w3.org/TR/WCAG22/#pause-stop-hide)
