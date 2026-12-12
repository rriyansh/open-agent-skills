---
name: rest-api-contract
description: "Define a stable REST resource contract before modifying routes."
---

# Rest api contract

Define a stable REST resource contract before modifying routes.

## Rules

- Document methods, status codes, error shape and pagination semantics; model a resource rather than an RPC when it fits.
- Keep server defaults additive; version changes that alter existing meaning or response shape.

## Anti-pattern

Never return HTTP 200 for validation failures or change pagination order silently.

## Verify

Exercise create/read/error/pagination through the HTTP adapter and compare to the published schema.

## Example

Return 201 and Location for an invoice create; reject missing currency with a typed 422 error.
