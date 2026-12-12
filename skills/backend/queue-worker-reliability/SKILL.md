---
name: queue-worker-reliability
description: "Design a worker that tolerates retries and partial failures."
---

# Queue worker reliability

Design a worker that tolerates retries and partial failures.

## Rules

- Treat delivery as at least once unless proven otherwise; make commands idempotent and attach per-attempt metadata.
- Set bounded retry with jitter and a dead-letter policy that preserves minimal investigation metadata.

## Anti-pattern

Never acknowledge before durable state or retry known permanent validation failures forever.

## Verify

Kill a fixture worker mid-task and verify redelivery, deduplication and final failure policy.

## Example

A thumbnail worker stores result by source hash before acknowledging queue delivery.
