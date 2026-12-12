---
name: sitemap-and-crawl-policy
description: "Expose only useful canonical URLs to crawlers and separate indexing controls."
---

# Sitemap and crawl policy

Expose only useful canonical URLs to crawlers and separate indexing controls.

## Rules

- List published 200 canonical pages in the sitemap; align lastmod with meaningful changes.
- Use robots for crawl guidance and noindex for accessible content not meant for indexing, with privacy controlled separately.

## Anti-pattern

Never add draft URLs, login pages or duplicate query variants to the sitemap.

## Verify

Read sitemap response, request sample routes and compare hosts, status and canonical values.

## Example

A static site generates its sitemap from the same published route manifest used by navigation.
