---
name: local-model-discovery
description: "Discover models locally without sending data to arbitrary destinations."
---

# Local model discovery

Discover models locally without sending data to arbitrary destinations.

## Rules

- Use explicit loopback or a user-approved configured endpoint and display detected model IDs.
- Keep preset-only behavior when model discovery is unavailable and don't auto-download large weights.

## Anti-pattern

Never scan networks or infer a local model is loaded from a generic port response.

## Verify

Test official local endpoint fixtures for empty list, unreachable host and supported model.

## Example

An editor offers its deterministic preset when Ollama is stopped and lists models when configured.
