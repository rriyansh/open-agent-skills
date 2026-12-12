---
name: localized-pages-and-hreflang
description: "Map real translated pages to correct language and canonical signals."
---

# Localized pages and hreflang

Map real translated pages to correct language and canonical signals.

## Rules

- Assign document language and direction, use self-canonical localized routes, and add only reciprocal hreflang for actual translations.
- Preserve search or section context when a reader switches languages if routes have equivalent information.

## Anti-pattern

Never mark an untranslated duplicate as a locale or canonicalize all variants to English.

## Verify

Run reciprocal hreflang assertions and check one longer and one RTL locale for navigability.

## Example

A French case study canonicalizes to its own /fr route and reciprocates with English via alternates.
