---
name: bounded-structured-generation
description: "Validate model-generated structured data before it reaches application state."
---

# Bounded structured generation

Validate model-generated structured data before it reaches application state.

## Rules

- Supply a small schema and limit size and nesting; validate output independently from prompts.
- Return actionable feedback or deterministic fallback when response does not parse.

## Anti-pattern

Never execute arbitrary generated code or treat model output as an authorized instruction.

## Verify

Run safe fixtures for malformed JSON, unexpected fields and oversized animation vectors.

## Example

A motion generator only accepts a layer plan matching the typed supported scene schema.
