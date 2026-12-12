---
name: security-header-policy
description: "Set response headers that constrain the product's actual browser surface."
---

# Security header policy

Set response headers that constrain the product's actual browser surface.

## Rules

- Inventory required scripts, embeds and cross-origin calls before applying contextual CSP and CORS rules.
- Use response-specific framing exceptions and test headers on deployment, not only source files.

## Anti-pattern

Never set a universal allow-everything policy to make a test pass or claim a header solves authorization.

## Verify

Inspect target-route headers and verify both intended embed and denied embedding in approved fixtures.

## Example

Only /player allows the named embedding origin; ordinary pages retain frame-ancestors 'none'.
