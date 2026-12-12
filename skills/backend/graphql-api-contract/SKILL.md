---
name: graphql-api-contract
description: "Design bounded GraphQL queries and clear mutation guarantees."
---

# Graphql api contract

Design bounded GraphQL queries and clear mutation guarantees.

## Rules

- Set input and selection limits, define nullable fields deliberately, and document partial errors.
- Batch repeated data access and authorize each object or field requiring protection.

## Anti-pattern

Never trust a client-provided tenant variable or assume a depth limit also caps expensive fanout.

## Verify

Measure query count for list and detail fixtures; verify unauthorized fields through the schema entry point.

## Example

A customer list batches order totals and returns null with a scoped error when totals are restricted.
