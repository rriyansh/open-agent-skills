---
name: responsive-media-handling
description: "Provide media sources and playback states suited to real browser capabilities."
---

# Responsive media handling

Provide media sources and playback states suited to real browser capabilities.

## Rules

- Declare format fallback and test the decoder rather than trusting file extensions.
- Keep media dimensions explicit and manage object URL lifetimes when files change.

## Anti-pattern

Never promise MOV decoding on all browsers or revoke a URL while a video needs it.

## Verify

Try a supported fixture, unsupported codec and large reference; verify cleanup on replacement.

## Example

Offer a browser-decoded MP4 or WebM and show a conversion hint for an unsupported MOV track.
