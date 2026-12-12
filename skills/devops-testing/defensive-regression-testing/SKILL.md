---
name: defensive-regression-testing
description: "Write the smallest meaningful regression fixture for a confirmed issue."
---

# Defensive regression testing

Write the smallest meaningful regression fixture for a confirmed issue.

## Rules

- Demonstrate pre-fix behavior through the affected surface, then keep the test assertive and targeted.
- Prefer deterministic fixtures and check optional failure or cancellation paths without external services.

## Anti-pattern

Never change a failing expectation simply to make CI green without validating the contract.

## Verify

Run the test before and after the patch; record its intended causal boundary.

## Example

An empty JUnit shard test confirms legitimate mixed shards compare without accepting an entirely empty side.
