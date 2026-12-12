---
name: debugging-and-review
description: Trace the root cause, review changed lines before committing and avoid unrelated work or context waste.
---

# Debugging and review

Begin from a repeatable symptom, the real entry point and the expected behavior. Locate the first useful error, distinguishing setup, test collection, runtime and delivery. Read a minimal set of files that can prove or disprove a candidate cause; expand only when evidence requires it.

## Review sequence

1. Reproduce the normal failing workflow with a small approved fixture and note the exact version, input and signal. If you can't reproduce, separate evidence from candidate explanations.
2. Trace the data and control flow across its first inconsistent boundary. Check official, version-matched docs for uncertain API or workflow behavior. Prefer a surgical contract-preserving fix and assert the repro plus a near-boundary case.
3. Review every changed hunk, including automation and dependency diffs. Ask whether it alters auth, caching, error/retry, concurrency, or a configuration implication. Remove formatting churn, invented refactors, unrelated file changes and accidental secrets.
4. Run focused and relevant integration checks. Compare exact PR head and CI SHA before merge, then confirm post-merge main. Report local, hosted, deployment and live-provider verification separately.

## Never

Never quote entire unchanged files just to explain a fix, infer root cause from a downstream failed status, force a green test by lowering assertions, or develop attacks to check defensive standards.

## Verify

Show independent before/after evidence where practical; use the user’s actual invocation. Check the final diff against the task and record pending or skipped paths honestly.

## Example

A local CLI finishes, but package consumers get command-not-found. Check the actual npm artifact rather than rewriting argument parsing. Prove missing built output on a fresh tarball, fix the preparation lifecycle, install the new artifact outside the source tree and verify the exact CI head.
