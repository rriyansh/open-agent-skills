---
name: contact-page-accessibility
description: "Make a contact route useful without leaking unnecessary information."
---

# Contact page accessibility

Make a contact route useful without leaking unnecessary information.

## Rules

- Include owner-approved channels, uptime or response expectations only if confirmed, and native field labels.
- Minimize fields and define validation, abuse controls, success and error states before release.

## Anti-pattern

Never make a public form demand sensitive personal information not necessary to answer the inquiry.

## Verify

Submit a benign fixture through the contact page and verify accessible success/errors with clear labels.

## Example

A small studio contact form asks name, email and project summary, not a birth date.
