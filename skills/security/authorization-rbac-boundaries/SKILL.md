---
name: authorization-rbac-boundaries
description: "Enforce least privilege and object ownership at every protected boundary."
---

# Authorization rbac boundaries

Enforce least privilege and object ownership at every protected boundary.

## Rules

- Define actor-resource-action decisions centrally; deny by default and check ownership server-side.
- Treat UI availability as guidance only; log sanitized denials for diagnostics where appropriate.

## Anti-pattern

Never rely on hidden buttons or trust a client-specified role to grant access.

## Verify

Test same-role users with different ownership and a role with restricted action against synthetic records.

## Example

A support agent can read assigned tickets but only the record owner can download private attachments.
