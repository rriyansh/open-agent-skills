---
name: cache-key-correctness
description: "Cache a result without confusing users, versions or permission scopes."
---

# Cache key correctness

Cache a result without confusing users, versions or permission scopes.

## Rules

- Include tenant, locale, parameters and response version in cache keys where they change the result.
- Choose TTL and invalidation rules based on acceptable staleness; define safe behavior on backend failure.

## Anti-pattern

Never key a personalized response by URL alone or cache an authorization error indefinitely.

## Verify

Verify isolation with two synthetic tenants, invalidation after update, and fallback on cache outage.

## Example

Key a pricing view by account, billing currency and catalog version; invalidate on price edits.
