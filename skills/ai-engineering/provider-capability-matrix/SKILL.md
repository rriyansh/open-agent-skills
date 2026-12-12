---
name: provider-capability-matrix
description: "Represent actual model provider capabilities without overclaiming availability."
---

# Provider capability matrix

Represent actual model provider capabilities without overclaiming availability.

## Rules

- Distinguish configured endpoint, catalog visibility, entitlement and successful inference.
- Track model modality and request compatibility separately from whether a provider offers a free tier.

## Anti-pattern

Never treat a listed model as authorized or promise free unlimited hosted generation.

## Verify

Verify official docs plus one authorized test per claimed live mode; label fixture-only behavior.

## Example

A catalog can show image and chat models while the app enables generation only for verified chat capability.
