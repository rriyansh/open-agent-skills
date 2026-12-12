---
name: runtime-provider-credentials
description: "Build opt-in provider auth without exposing keys or claiming account entitlements."
---

# Runtime provider credentials

Build opt-in provider auth without exposing keys or claiming account entitlements.

## Rules

- Keep keys in an explicitly authorized injection path, redact errors and prefer short-lived in-memory handling where appropriate.
- Separate test credentials, test environments and production limits; don't write keys into project files.

## Anti-pattern

Never include API keys in prompts, browser logs, published settings or error messages.

## Verify

Verify dummy key redaction and actual provider behavior only when an authorized key is available.

## Example

An NVIDIA integration shows 'key not configured' while the local scene preset still creates output.
