---
name: controlled-outbound-requests
description: "Restrict the server to intended outbound service destinations."
---

# Controlled outbound requests

Restrict the server to intended outbound service destinations.

## Rules

- Use configured routes and explicit allowlists, covering IP resolution, redirects and connection limits according to deployment.
- Remove arbitrary URL inputs where possible; recheck destination policy before following redirects, or disable them.

## Anti-pattern

Never accept an arbitrary backend URL into a privileged fetch route or trust URL string prefixes.

## Verify

Test a configured local fixture and a rejected unconfigured destination with no external probing.

## Example

An image import worker reads from configured storage keys rather than fetching arbitrary request URLs.
