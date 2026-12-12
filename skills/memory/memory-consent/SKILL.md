---
name: memory-consent
description: "Enable optional project memory without silently collecting personal facts."
---

# Memory consent

Enable optional project memory without silently collecting personal facts.

## Rules

- Ask whether the project should retain context and describe what files and audiences are involved.
- Record only explicitly approved project information; support read, edit, removal and a clear off state.

## Anti-pattern

Never scrape chat history or turn installation consent into permission to store everything.

## Verify

Initialize a fixture workspace, confirm no memory until enabled and verify cleanup by owner.

## Example

A maintainer opts in to saving runtime constraints but declines retention of personal contact details.
