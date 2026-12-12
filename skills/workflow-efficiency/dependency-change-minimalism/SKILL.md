---
name: dependency-change-minimalism
description: "Update packages deliberately without noisy unrelated resolution changes."
---

# Dependency change minimalism

Update packages deliberately without noisy unrelated resolution changes.

## Rules

- Identify the exact dependency and why the project needs that change; use the native package manager.
- Review diff across manifest and lockfile, including transitive shifts and advisories.

## Anti-pattern

Never regenerate the entire lockfile just to change one script unless unavoidable and explained.

## Verify

Install cleanly from the resolved lock and exercise the affected normal workflow.

## Example

Update one compatible test dependency and avoid upgrading all browser packages on the same branch.
