---
name: responsive-editorial-layout
description: "Preserve an editorial composition without clipping or horizontal overflow."
---

# Responsive editorial layout

Preserve an editorial composition without clipping or horizontal overflow.

## Rules

- Center a practical maximum reading width while keeping an independent wider media grid where justified.
- Use minmax(0,1fr), logical padding and wrapping text before adding a device-specific exception.

## Anti-pattern

Never hide content with overflow-x:hidden to conceal a broken grid.

## Verify

Inspect every breakpoint around its boundary; verify long URL, heading and card content still read naturally.

## Example

A case study spans 760px on desktop and folds to one column with 20px gutters on a small phone.
