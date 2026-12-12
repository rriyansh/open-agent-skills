---
name: not-found-and-archives
description: "Keep navigation useful when content moves or disappears."
---

# Not found and archives

Keep navigation useful when content moves or disappears.

## Rules

- Return a real 404 for missing resources and offer search, basic navigation and archive access where meaningful.
- Archive old content with clear dates and preserve URLs or redirects when there is an equivalent replacement.

## Anti-pattern

Never serve every missing page as a 200 copy of the homepage.

## Verify

Request an unknown path directly and check status, navigation and view-source metadata.

## Example

A removed project links to a relevant case study only if there is a true replacement; otherwise show accessible not-found.
