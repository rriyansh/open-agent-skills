---
name: parameterized-database-access
description: "Prevent untrusted input from reshaping database queries."
---

# Parameterized database access

Prevent untrusted input from reshaping database queries.

## Rules

- Use bound values through the driver/ORM and map dynamic identifiers from a fixed allowlist.
- Review raw-query exceptions and ensure error details do not disclose schema internals.

## Anti-pattern

Never concatenate an external search term, sort field or tenant ID into query syntax.

## Verify

Assert that ordinary punctuation remains part of a search value and unknown sort modes are rejected.

## Example

Map sort=recent to a predefined created_at expression and bind the customer name as a value.
