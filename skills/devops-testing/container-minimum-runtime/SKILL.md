---
name: container-minimum-runtime
description: "Build a small runtime container with bounded privileges and predictable behavior."
---

# Container minimum runtime

Build a small runtime container with bounded privileges and predictable behavior.

## Rules

- Use a slim supported base, non-root runtime user and only files necessary for execution.
- Validate health, graceful signals and read-only input mounting where applicable.

## Anti-pattern

Never use a privileged container just to avoid permission debugging or bake keys into layers.

## Verify

Inspect image history and run a representative CLI fixture under the documented runtime contract.

## Example

A spec compiler mounts a sample directory read-only and returns output without network.
