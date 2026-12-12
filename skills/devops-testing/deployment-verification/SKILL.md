---
name: deployment-verification
description: "Distinguish passing CI, deployed build and visible production behavior."
---

# Deployment verification

Distinguish passing CI, deployed build and visible production behavior.

## Rules

- Use exact commit/release metadata and production checks for main routes or APIs.
- Allow time for external processing and verify the served asset version, not just a dashboard button.

## Anti-pattern

Never claim a deployment from a preview, green CI or a cached screenshot alone.

## Verify

Confirm status, asset provenance and one live interaction in the authorized environment.

## Example

A Worker build is green but a cloud browser gets HTTP 403; report those separately.
