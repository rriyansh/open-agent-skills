---
name: embeddings-and-reranking
description: "Validate retrieval vectors and relevance evidence across ranking stages."
---

# Embeddings and reranking

Validate retrieval vectors and relevance evidence across ranking stages.

## Rules

- Check shape, length and finite values before storing vectors; use consistent model/version tags.
- Treat reranking as a relevance estimate and handle zero candidates explicitly.

## Anti-pattern

Never add a fabricated trace saying reranking ran when no candidate reached it.

## Verify

Exercise malformed embedding output and an empty retrieval candidate set through the real route.

## Example

A local retrieval pipeline returns a no-match state and skips reranking without claiming a confident answer.
