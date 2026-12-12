---
name: documentation-from-evidence
description: "Write setup and result claims directly from tested commands and artifacts."
---

# Documentation from evidence

Write setup and result claims directly from tested commands and artifacts.

## Rules

- Read manifest, entry point and release first; run representative onboarding in a clean environment.
- Label local-only, mocked, hosted and production evidence separately.

## Anti-pattern

Never describe an inferred benchmark, release version, model quality or paid-tier guarantee as verified.

## Verify

Copy the documented start command into a clean shell and compare expected output.

## Example

Document the actual Node version and MP4 smoke output, not unsupported browser export guarantees.
