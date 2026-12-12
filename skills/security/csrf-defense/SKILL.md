---
name: csrf-defense
description: "Prevent unwanted state changes in cookie-authenticated requests."
---

# Csrf defense

Prevent unwanted state changes in cookie-authenticated requests.

## Rules

- Use framework CSRF protections or a token tied to the authenticated session and verify origin appropriately.
- Make GET and HEAD safe and document cross-origin credential requirements.

## Anti-pattern

Never rely on loose Referer substring checks or consider SameSite alone adequate for all deployment patterns.

## Verify

Run approved local fixtures for absent tokens and successful same-origin writes.

## Example

A profile update rejects a request without its session-bound token; reading profile remains unaffected.
