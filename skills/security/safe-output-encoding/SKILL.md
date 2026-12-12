---
name: safe-output-encoding
description: "Keep untrusted text inert at browser rendering boundaries."
---

# Safe output encoding

Keep untrusted text inert at browser rendering boundaries.

## Rules

- Use framework escaping and textContent for plain text; sanitize genuinely necessary rich content with a maintained allowlist.
- Check HTML, URL and JavaScript contexts separately, and consider CSP a second layer rather than a replacement.

## Anti-pattern

Never interpolate user input into raw innerHTML or treat a URL validator as an HTML sanitizer.

## Verify

A test containing punctuation and benign markup should display as text; confirm no unexpected DOM nodes appear.

## Example

Render a user caption through textContent and parse trusted markup only in an isolated preview contract.
