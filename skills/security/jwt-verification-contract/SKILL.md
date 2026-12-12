---
name: jwt-verification-contract
description: "Verify signed token claims according to a pinned issuer contract."
---

# Jwt verification contract

Verify signed token claims according to a pinned issuer contract.

## Rules

- Use a reviewed verification library with an explicit algorithm set, issuer, audience, clock skew and expiry checks.
- Plan key rotation and cache trusted verification keys with a bounded strategy.

## Anti-pattern

Never decode without verifying or choose verification policy from attacker-controlled token fields.

## Verify

Generate benign signed fixtures with wrong audience, expired timestamps and expected claims.

## Example

An API rejects a validly signed token issued for its staging audience when running in production.
