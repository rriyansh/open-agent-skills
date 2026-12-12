---
name: offline-and-live-test-separation
description: "Make it clear whether a provider or network integration was actually tested."
---

# Offline and live test separation

Make it clear whether a provider or network integration was actually tested.

## Rules

- Use local contract fixtures for stable CI and separate opt-in live smoke tests with authorized accounts.
- Report status, environment, credential scope and feature verified without exposing values.

## Anti-pattern

Never report a mocked provider as live or assume a free tier is unlimited.

## Verify

Run offline fixtures without credentials and verify live smoke uses an explicitly approved minimal workload.

## Example

A local HTTP fixture verifies request serialization; live inference remains unverified until a configured provider succeeds.
