---
name: pagination-stability
description: "Page through changing data without skipping or duplicating records unexpectedly."
---

# Pagination stability

Page through changing data without skipping or duplicating records unexpectedly.

## Rules

- Define a deterministic order and tie-breaker; use opaque cursors tied to filter semantics.
- Document snapshot versus live paging and enforce a maximum page size.

## Anti-pattern

Never order by timestamp alone when collisions are possible or reveal raw sensitive cursor contents.

## Verify

Insert equal timestamps and a new row between page requests; confirm the documented continuation contract.

## Example

Use created_at plus id descending for invoice listing and attach a signed filter-bound cursor if needed.
