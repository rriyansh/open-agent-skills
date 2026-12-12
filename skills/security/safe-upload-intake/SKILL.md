---
name: safe-upload-intake
description: "Accept files into a staged pipeline with explicit type and resource limits."
---

# Safe upload intake

Accept files into a staged pipeline with explicit type and resource limits.

## Rules

- Validate decoded type, size and dimensions independently from the client-supplied name and extension.
- Generate storage identifiers, isolate untrusted files and clean up failed staging before promotion.

## Anti-pattern

Never make a raw upload executable or write it under an untrusted relative path.

## Verify

Test benign oversized data, unsupported type and same-name distinct uploads using generated fixtures.

## Example

An image queue stages a small PNG, checks dimensions and replaces the temporary name before storage.
