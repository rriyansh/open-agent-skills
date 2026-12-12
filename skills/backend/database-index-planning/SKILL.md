---
name: database-index-planning
description: "Select indexes from real filter, join and ordering patterns."
---

# Database index planning

Select indexes from real filter, join and ordering patterns.

## Rules

- Review representative execution plans and table cardinalities before choosing index column order.
- Measure storage and write cost as well as read speed; prefer the smallest useful index.

## Anti-pattern

Never add an index for every column or extrapolate from tiny synthetic tables alone.

## Verify

Compare rows touched and latency on documented test data; record write amplification or contention.

## Example

Index tenant_id plus created_at for a tenant-scoped recent invoice query rather than created_at alone.
