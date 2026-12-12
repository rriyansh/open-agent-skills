---
name: evaluation-dataset-provenance
description: "Build meaningful model tests with consent and representative examples."
---

# Evaluation dataset provenance

Build meaningful model tests with consent and representative examples.

## Rules

- Document sources, permitted use, transformations and leakage boundaries.
- Version fixtures and labels; separate validation examples from training and high-stakes evaluation.

## Anti-pattern

Never include private training rows or add test answers to the prompt to inflate scores.

## Verify

Verify duplicates, stable IDs and category coverage before comparing metrics.

## Example

An invoice extractor uses synthetic invoices with held-out vendors and no real customer identifiers.
