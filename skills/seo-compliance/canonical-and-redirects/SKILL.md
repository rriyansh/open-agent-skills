---
name: canonical-and-redirects
description: "Consolidate duplicate URLs without discarding valid content or query state."
---

# Canonical and redirects

Consolidate duplicate URLs without discarding valid content or query state.

## Rules

- Choose canonical HTTPS hosts and stable content URLs; preserve meaningful query strings while removing only documented tracking parameters.
- Use one-hop redirects for stable replacements and avoid redirecting legitimate error routes to home.

## Anti-pattern

Never rely on robots.txt as a redirect or canonical control.

## Verify

Follow redirect chains for representative old paths and compare final URL, status and canonical metadata.

## Example

Redirect www to apex in one hop while preserving /projects/demo?lang=fr.
