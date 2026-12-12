---
name: release-package-smoke
description: "Verify what consumers actually install, not just the checkout."
---

# Release package smoke

Verify what consumers actually install, not just the checkout.

## Rules

- Build the release artifact, inspect included files, install into a fresh workspace and invoke its real entry point.
- Verify package metadata, version and expected commands against the release ref.

## Anti-pattern

Never assume a command works on npm because it works against an unbuilt local source tree.

## Verify

Record exact artifact, tag, installed version and output in CI.

## Example

Pack a TypeScript CLI, install the tarball with npx and run a real subcommand outside the source directory.
