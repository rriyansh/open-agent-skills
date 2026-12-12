---
name: authentication-session-lifecycle
description: "Protect sessions from issuance through expiry and revocation."
---

# Authentication session lifecycle

Protect sessions from issuance through expiry and revocation.

## Rules

- Rotate sessions on sign-in and privilege changes; choose secure cookie properties matching deployment requirements.
- Expire idle sessions and support server-side revocation for relevant high-impact events.

## Anti-pattern

Never place long-lived login tokens in URLs or log them during account debugging.

## Verify

Verify sign-out, expired session and privilege changes through a controlled staging flow.

## Example

An administrator promotion rotates the session ID and requires a current credential challenge.
