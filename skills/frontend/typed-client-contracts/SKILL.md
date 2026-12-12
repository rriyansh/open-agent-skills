---
name: typed-client-contracts
description: "Share API types across the UI adapter without confusing runtime validation."
---

# Typed client contracts

Share API types across the UI adapter without confusing runtime validation.

## Rules

- Use generated or shared contract types where compatible, and validate uncertain external data before using it.
- Map wire values to UI state once at the boundary and show useful errors for malformed responses.

## Anti-pattern

Never use a type assertion as proof that JSON returned by a service is valid.

## Verify

Feed valid and malformed fixture responses through the actual client request path.

## Example

An API timestamps seconds; the dashboard adapter converts milliseconds once and enforces finite numeric values.
