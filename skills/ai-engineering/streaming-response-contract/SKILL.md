---
name: streaming-response-contract
description: "Stream validated progress without corrupting final state or exposing private data."
---

# Streaming response contract

Stream validated progress without corrupting final state or exposing private data.

## Rules

- Define bounded event types, output limits, cancellation propagation and final result semantics.
- Handle split UTF-8 and partial records across chunks; collect errors in a safe event envelope.

## Anti-pattern

Never log raw chunks or mark success when a stream terminates without its final result.

## Verify

Test chunk splits, cancellation and EOF before terminal event.

## Example

A generator streams safe status messages; only a validated final scene becomes editable.
