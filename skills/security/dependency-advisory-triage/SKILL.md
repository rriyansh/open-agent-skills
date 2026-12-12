---
name: dependency-advisory-triage
description: "Review dependencies defensively with exact versions and applicability."
---

# Dependency advisory triage

Review dependencies defensively with exact versions and applicability.

## Rules

- Use the lockfile and official advisories to check affected versions and reachable runtime features.
- Apply the smallest supported upgrade and run normal compatibility tests; record any accepted risk and owner.

## Anti-pattern

Never invent advisories or lower security gates, and never create a vulnerability exploit to verify a dependency finding.

## Verify

Compare pinned versions before/after and exercise the normal app path on the supported matrix.

## Example

Update a parser to its patched maintenance version and confirm both documented valid inputs and normal CLI behavior.
