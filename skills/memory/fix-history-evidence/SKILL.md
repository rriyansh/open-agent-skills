---
name: fix-history-evidence
description: "Preserve useful root-cause and verification evidence from a shipped fix."
---

# Fix history evidence

Preserve useful root-cause and verification evidence from a shipped fix.

## Rules

- Record symptom, root cause, exact verification and commit or PR link.
- Note unresolved environments so a future session doesn't repeat a disproven diagnosis.

## Anti-pattern

Never save a tentative cause as confirmed or omit a hosted test not actually run.

## Verify

Cross-check the short entry against the original observed test or release result.

## Example

Distinguish a local fallback model test from a live-provider API verification.
