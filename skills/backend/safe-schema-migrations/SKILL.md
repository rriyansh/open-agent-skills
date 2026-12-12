---
name: safe-schema-migrations
description: "Roll out schema changes across mixed application versions safely."
---

# Safe schema migrations

Roll out schema changes across mixed application versions safely.

## Rules

- Use expand, backfill, switch, contract; keep old and new clients working during rollout.
- Batch backfills with checkpoints and measure lock duration; plan rollback before irreversible changes.

## Anti-pattern

Never make a hot large-table column required before older writers and existing rows are compatible.

## Verify

Run old binaries against the expanded schema and test an interrupted backfill and retry.

## Example

Add nullable delivery_state, backfill in batches, switch reads, then enforce NOT NULL later.
