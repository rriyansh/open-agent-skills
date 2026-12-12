---
name: secrets-in-ci
description: "Keep build credentials scoped and unavailable to untrusted workflows."
---

# Secrets in ci

Keep build credentials scoped and unavailable to untrusted workflows.

## Rules

- Prefer short-lived credentials and minimal job permissions; designate trusted execution contexts.
- Prevent forked input from accessing privileged secrets and require protected publication environments.

## Anti-pattern

Never put credentials in action arguments, log exports or fork PR fixtures.

## Verify

Review workflow permissions and run a fake-secret redaction fixture without touching live credentials.

## Example

A PR build runs read-only; a protected tag release uses separate OIDC deployment permissions.
