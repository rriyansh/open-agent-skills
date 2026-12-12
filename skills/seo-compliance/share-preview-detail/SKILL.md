---
name: share-preview-detail
description: "Make social metadata honest for each page and resilient to crawler differences."
---

# Share preview detail

Make social metadata honest for each page and resilient to crawler differences.

## Rules

- Use absolute, fetchable image URLs and a per-page title/description; compose text within typical image cropping.
- Verify a static image fallback before promising animated or provider-specific cards.

## Anti-pattern

Never promise autoplay inside messaging apps or point to a localhost asset in metadata.

## Verify

Request the published image and inspect MIME, dimensions and metadata across homepage and a project route.

## Example

Use a 1200×630 PNG as a fallback for a logo player card; list animation limitations.
