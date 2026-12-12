---
name: service-layer-boundaries
description: "Keep transports thin and domain rules shared across entry points."
---

# Service layer boundaries

Keep transports thin and domain rules shared across entry points.

## Rules

- Separate request parsing, business invariants and persistence; pass explicit typed commands to the service.
- Choose transaction boundaries around a business operation rather than one per helper call.

## Anti-pattern

Never duplicate authorization and invariants in REST, GraphQL and queue handlers independently.

## Verify

Call the same service through two adapters and assert identical invariant failures using bounded fixtures.

## Example

Both HTTP and nightly workers use one InvoiceService to enforce invoice period and status.
