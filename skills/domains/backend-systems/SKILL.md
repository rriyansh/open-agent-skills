---
name: backend-systems
description: Design modular API services with explicit validation, predictable data access and compatible migrations.
---

# Backend systems

Identify the boundary the consumer sees: versioned request/response contract, ownership, data size limits, latency expectations, and what fails safely. Keep transport, business decisions and storage responsibilities separate; document side effects and idempotency before adding retries.

## Design and implementation

- Validate unknown input against an explicit boundary schema with type, range, allowed fields and meaningful error classes. Enforce authorization using trusted identity and object ownership, not UI guesses. Distinguish invalid input, conflicts, expected provider failures and internal errors without exposing secrets.
- Choose indexes from real predicates, joins and ordering. Review plans and write overhead. Use stable pagination, sensible timeout ceilings and bounded expensive work. For caching, key by every context that changes the result and specify allowed staleness, invalidation and degraded behavior.
- Enforce per-principal and workload quotas, return useful retry guidance where appropriate and define how limiter failure should behave. Use durable idempotency records for retryable mutations and bounded backoff for transient errors.
- For rolling migrations, expand, backfill, switch and later contract. Take lock duration and existing invalid data seriously; verify mixed-version readers and writers and interruption recovery before removing any obsolete column.

## Never

Never equate a typed frontend with trusted JSON, log provider credentials to diagnose failures, use one shared cache for private user state, or claim zero downtime based only on an empty database test.

## Verify

Exercise the real HTTP route through valid, unauthorized, invalid and conflicting inputs. Capture execution plans with representative data, duplicate mutation behavior, and the rollback condition. Use staged mixed-version tests before deployment and verify actual health after release.

## Example

An invoice endpoint sorts by tenant, creation time and ID, bounds page size and returns a typed 422 for malformed amounts. A new nullable processing state rolls out additively; resumable batches backfill it before old workers are retired and the property becomes required.
