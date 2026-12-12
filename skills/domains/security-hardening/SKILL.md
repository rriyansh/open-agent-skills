---
name: security-hardening
description: Review application changes defensively for trust boundaries, authorization, safe output, secret handling and dependency risk.
---

# Security hardening

Use a threat review tied to the service's actual assets, trust boundaries and routes. Stay within authorized defensive code and synthetic fixtures; the goal is to reduce exposure, not to demonstrate exploitation.

## Review controls

- For browser output, use safe rendering primitives and context-specific encoding. Sanitize required rich content with a maintained allowlist; avoid inventing a sanitizer. For cookie-authenticated writes, use framework CSRF protections and appropriate origin checks, cookie policy and safe methods. For database query boundaries, parameterize data and map selectable identifiers from a fixed allowlist.
- Enforce server-side authorization per operation and resource, deny by default, rotate and expire sessions appropriately, and use supported token verification with explicit issuer/audience. Scope secrets to least-privilege identities and inject them at runtime. Check log, client bundle, telemetry and error boundaries for accidental disclosure.
- Review lockfiles and version-matched primary advisory references. Distinguish vulnerable-version presence from reachable impact without producing exploits. Apply the smallest supported update, preserve meaningful CI gates and retest normal behavior.
- Fit CSP, CORS and rate/resource caps to each real response surface. Confirm relevant security headers on the deployed origin rather than assuming framework defaults. Label inspection limitations instead of claiming certification.

## Never

Never reproduce exploits, develop vulnerability payloads, scan external targets or automate offensive steps. Never trust client roles, disable browser protections to make a test pass, or put reusable credentials in fixtures.

## Verify

Inspect the checked-in diff and built output for accidental secret inclusion. Exercise allowed and denied roles with two synthetic users, benign punctuation/markup shown as text, CSRF guard cases through a staged own app, and relevant app functionality under tightened headers. Run dependency checks against exact pinned versions and record scope.

## Example

A comment form renders stored text as textContent, requires the session's CSRF token for writes, and stores the body with a bound value. The export route checks workspace ownership and intercepts a fixture provider failure so the dummy credential never appears in the browser or logs.
