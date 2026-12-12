---
name: strict-payload-validation
description: "Reject ambiguous data at the service boundary with actionable errors."
---

# Strict payload validation

Reject ambiguous data at the service boundary with actionable errors.

## Rules

- Decode into a trusted schema; make enum, max lengths, nested depth and unknown-field behavior explicit.
- Keep validation distinct from permission checks and normalize data only where the contract says so.

## Anti-pattern

Never coerce an arbitrary nonempty string into true or expose rejected credentials in errors.

## Verify

Run valid, missing, oversized and wrong-type fixtures through actual request decoding.

## Example

Reject quantity string '12x' instead of converting it to 12 during checkout.
