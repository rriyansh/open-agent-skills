---
name: secret-handling-and-rotation
description: "Keep credentials out of code, logs, build artifacts, and workflow output."
---

# Secret handling and rotation

Keep credentials out of code, logs, build artifacts, and workflow output.

## Rules

- Load secrets from an approved injection path and redact at request/log boundaries.
- Use narrowly scoped identities and document revocation and rotation without publishing secret values.

## Anti-pattern

Never paste keys in source, test screenshots, model prompts or client env variables exposed by a bundler.

## Verify

Scan the changed diff and built artifact with approved local tooling; verify a dummy value is redacted.

## Example

A server proxy reads its provider token at runtime and returns only generic upstream error classes.
