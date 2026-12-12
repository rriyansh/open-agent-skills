---
name: webhook-delivery-contract
description: "Process legitimate webhook deliveries with bounded verification and retries."
---

# Webhook delivery contract

Process legitimate webhook deliveries with bounded verification and retries.

## Rules

- Verify provider signatures using the exact bytes and documented freshness window, then deduplicate delivery IDs.
- Acknowledge durable intake quickly and process effects asynchronously when the provider expects fast replies.

## Anti-pattern

Never parse and reserialize a body before signature verification or log signing credentials.

## Verify

Use provider-documented synthetic fixtures for accepted and rejected signatures; verify a duplicate does not repeat effects.

## Example

A payment event creates one internal receipt even when the vendor redelivers the same event.
