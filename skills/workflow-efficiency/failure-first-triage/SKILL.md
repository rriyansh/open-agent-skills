---
name: failure-first-triage
description: "Diagnose the first useful failure rather than the last observed symptom."
---

# Failure first triage

Diagnose the first useful failure rather than the last observed symptom.

## Rules

- Find the earliest reliable error and locate whether it occurs in setup, collection, execution or teardown.
- Use one distinguishing test per hypothesis and stop repeating unchanged inputs.

## Anti-pattern

Never infer the cause from a generic nonzero exit status or unrelated deprecation warning.

## Verify

Capture the underlying traceback and verify the known failure disappears with the minimal fix.

## Example

A GitHub run fails when listing a Mock from a fixture; initialize the fixture record list and rerun.
