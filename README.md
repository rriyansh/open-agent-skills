# Open Agent Skills

**122 local playbooks. Install one, a domain pack, or the full catalog without replacing your existing instructions.**

[Release v0.2.0](https://github.com/rriyansh/open-agent-skills/releases/tag/v0.2.0) · [Changelog](CHANGELOG.md) · [Build and package CI](https://github.com/rriyansh/open-agent-skills/actions/workflows/ci.yml)

Maintained by [Reyansh Dixit](https://github.com/rriyansh), with related projects in the [portfolio](https://iamreyansh.online/).

## Tech stack

| Layer | Technology |
| --- | --- |
| Runtime | Node.js and TypeScript ES modules, with no npm runtime dependencies; use Node.js 22.18+ or 24+ for the direct-source commands below |
| Skill data | Local Markdown playbooks; CLI supports catalog lookup, installation/export, and read-only structured drift checks |
| Packaging | TypeScript compiler emits the JavaScript npm executable; the package includes the skill catalog |
| Verification | Built-in `node --test` runner and GitHub Actions build/package checks on Linux, macOS, and Windows |

## Quickstart & Run Commands

Node.js 22.18+ on the Node 22 line, or Node.js 24+.

None. No `.env.example` or model keys are needed.

```bash
git clone --branch main https://github.com/rriyansh/open-agent-skills.git && cd open-agent-skills
node src/cli.ts list --category design-foundations
node src/cli.ts print motion-pacing-and-physics
```

The direct-source CLI needs no npm install. The commands above are read-only. For the npm build/test route, run `npm ci --ignore-scripts && npm test`.

## Quickstart: pick a task

Start with the result you want. Install one playbook first; you can add a pack later.

| I want to… | Playbook ID | What it helps you do |
| --- | --- | --- |
| Make a product demo readable | `motion-pacing-and-physics` | Plan when text appears, settles, and stays still long enough to read. |
| Check an AI assistant for invented claims | `truthful-mentor` | Separate verified facts from assumptions and flag what still needs checking. |
| Check text contrast over a gradient | `color-and-gradient` | Test the weakest foreground/background pair across the rendered gradient. |
| Verify an npm release before publishing | `release-package-smoke` | Test the packed artifact from a clean install, not just the source checkout. |

From your project directory with Node.js 22+, npm, and Git, copy this recipe. It starts with the product demo playbook; to use a different one, copy its ID from the table into the `skill=` line.

```sh
package='git+https://github.com/rriyansh/open-agent-skills.git#v0.2.0'
skill='motion-pacing-and-physics'
npx --yes --package="$package" open-agent-skills print "$skill"
npx --yes --package="$package" open-agent-skills add "$skill"
npx --yes --package="$package" open-agent-skills check "$skill"
```

`print` shows the playbook without writing to your project. `add` installs that one file at `.agents/skills/<playbook-id>/SKILL.md` by default. `check` confirms the file matches the package without changing it. LF and CRLF line endings are equivalent; other edits are still reported and never overwritten. For another supported host, use the same `--target` on `add`, `check`, and `diff`.

First use downloads the Git source and build dependencies. The installed CLI itself does not contact a model or require an API key. For reproducible usage, keep the release tag or substitute a reviewed commit rather than using `main`.

![Terminal preview: Open Agent Skills reports an edited local skill without overwriting it](docs/install-check.svg)

## Find the right playbook

Use the same npx prefix before the commands below; these short forms assume the program is already on PATH.

| Example | Result |
| --- | --- |
| `open-agent-skills add --category domains` | Install motion graphics, frontend UI, backend systems, security hardening, and debugging/review. |
| `open-agent-skills add --category chat` | Install everyday chat, Indian/global context, and product/business coaching. |
| `open-agent-skills list --category backend` | Find the 12 backend skills, their categories and descriptions. |
| `open-agent-skills list --search graphql` | Search names, categories, and descriptions locally. Multiple words can appear in any order; all must match. |
| `open-agent-skills list --category backend --json` | Emit a JSON array of skill names, categories, and descriptions for scripts. |
| `open-agent-skills --version` | Print the installed package version. |
| `open-agent-skills print queue-worker-reliability` | Copy one concise playbook into a normal chat. |
| `open-agent-skills add --all --target claude` | Install all bundled playbooks into the current project's Claude Code skill folders. |
| `open-agent-skills check --category security` | Read-only check of the 12 default-target files; 0 content match, 1 missing or changed, 2 blocked path or bad arguments. |
| `open-agent-skills diff truthful-mentor` | Explain what changed in one installed playbook, without printing or replacing local text. |
| `open-agent-skills export --category frontend` | Write review copies as AGENTS.md, CLAUDE.md, GEMINI.md, .cursorrules and CHAT.md in an isolated exports folder. |

Use `open-agent-skills <command> --help` (or `-h`) for focused usage and exit codes where applicable, without running the command.

`list --json` writes only the JSON array to stdout. It exits 0 for matches, 1 with `[]` for no matches, and 2 for invalid input (details on stderr).

Run `open-agent-skills diff truthful-mentor --target agents --root .` to see a read-only summary of changed sections, nested headings, frontmatter fields, and verification step positions. Both `diff --json` and `check --json` return an array of workspace-relative `path` and `status` records. Only `Changed` records add a `details` object; `OK` and `Missing` records are unchanged. Exit codes stay the same: 0 for a match, 1 for a missing or changed skill, and 2 for invalid input or a blocked path.

The summary uses packaged labels, counts, and positions. Local-only labels use placeholders; added local headings and sections include their source line. Local prose, values, and commands aren't printed. Fenced examples aren't interpreted as headings. Frontmatter comparisons scan conventional top-level fields rather than running a YAML interpreter; unsupported or malformed syntax can appear as an opaque frontmatter change. Verification steps are positional within headings like **Verify** and **Verification**. Edits beyond LF/CRLF conversion still report `Changed`. Lists show up to 50 entries each and count any omitted results.


#### Save a drift report in CI

Use the same skill ID, target, and workspace root you used during installation. Use the CLI built from this revision or from a release containing `diff`.

```sh
open-agent-skills diff exact-head-ci-verification --root .
open-agent-skills check exact-head-ci-verification --root . --json > skill-check.json
```

The second command still exits `1` on drift, even with stdout redirected. Configure your CI artifact upload to run even when this check fails so `skill-check.json` is available for review. For a changed file, look at `details.headings`, `details.sections`, `details.frontmatter.fields`, and `details.verification` to see what changed. A local-only heading or section has an `installedLine` pointing to its location in the installed file. Review the installed file locally to see its text.

Keep export packs side by side with `export --category frontend --by-category` and
`export --category backend --by-category`. These write to separate
`.open-agent-skills/exports/<category>/` folders without touching either the old
exports or your project instructions. Without `--by-category`, the destination
stays `.open-agent-skills/exports/` for existing scripts.

Prefer a specific playbook or domain pack over pasting the complete catalog into every prompt. To generate a business-site brief, start with `business-web-design` and `auto-seo-and-pages`: brand-authorized typography, semantic metadata, supporting route scaffolds and evidence gates before publication. For a bakery or consumer label, choose `creative-brand-design` instead. Playbooks give guidance; they don't publish pages, draft verified legal policies from guesses, or override a host's instructions.

### Review a category without installing it

Run this from an existing workspace after putting `open-agent-skills` on PATH:

```sh
open-agent-skills export --category backend --by-category
open-agent-skills export --category frontend --by-category
```

Inspect the generated `.open-agent-skills/exports/backend/AGENTS.md` and
`.open-agent-skills/exports/frontend/AGENTS.md` as review copies. This does not
replace a root `AGENTS.md` or register skills with a host. Category exports
can coexist, and the CLI refuses to overwrite a conflicting edited export.
After review, use `add` with the target for the host you actually use if you
want to install an individual playbook instead.

## Supported install formats

| Host | Target | Destination in the selected root |
| --- | --- | --- |
| Codex | `agents` (default) | `.agents/skills/NAME/SKILL.md` |
| Claude Code | `claude` | `.claude/skills/NAME/SKILL.md` |
| Gemini CLI | `gemini` | `.gemini/skills/NAME/SKILL.md` |
| Cursor | `cursor` | `.cursor/rules/NAME.mdc`, manual rather than always-on |
| Windsurf, Cline, ChatGPT and other chat surfaces | Paste-only support here | Run `print SKILL`, review and paste. |

Use `--root DIR` to select an **existing** workspace. For a supported client whose official documentation defines global discovery under your home directory, you can explicitly pass `--root "$HOME"`. Check your installed client and its documented locations first; the installer does not silently target global settings. Tests verify file formats and installer behavior, not native activation in every host. [Compatibility and local MCP catalog](docs/compatibility.md).

## Opt-in project memory

Memory is off until you explicitly initialize the current workspace. It is plain local Markdown, not account memory and not automatic cloud sync:

```sh
open-agent-skills memory init
printf '%s\n' 'Use SQLite for the offline demo; revisit after measuring concurrent writers.' |
  open-agent-skills memory record decision
open-agent-skills memory list
open-agent-skills memory read decision-REPLACE-WITH-LISTED-ID.md
```

The four note kinds are `preference`, `brand`, `decision` and `fix`. Pass only a user-approved project fact on stdin. Use documented local notes only where your host has permission to read them. Do not pipe or persist credentials, private transcripts or personal records. The CLI rejects recognizable credential patterns as a backup, not a comprehensive detector. Add `.openagent/memory/` to the destination repository's ignore policy yourself; initialization intentionally does not alter your .gitignore. Remove the guide to disable operations or remove individual entries to forget them locally. Never read, write or paste memory into another workspace without checking scope and audience.

## Run directly from a reviewed Git checkout

With **Node.js 22.18+ on the Node 22 line, or Node.js 24+**, run the CLI directly from this revision's source without npm, compiler downloads, or an API key. This path requires a checkout containing the direct-source support; it does not work with old tags such as v0.2.0. Put your reviewed commit SHA in `OPEN_AGENT_SKILLS_REF` first:

```sh
git clone --no-checkout --filter=blob:none https://github.com/rriyansh/open-agent-skills.git
git -C open-agent-skills checkout --detach "$OPEN_AGENT_SKILLS_REF"
node open-agent-skills/src/cli.ts list --category design-foundations
node open-agent-skills/src/cli.ts add motion-pacing-and-physics --root "$PWD"
node open-agent-skills/src/cli.ts check motion-pacing-and-physics --root "$PWD"
```

The checkout must be trusted; Node executes its reviewed CLI source, while installed skills remain plain Markdown. The clone needs network access initially; commands can then run offline. The standard npm package path and its Node 22 support are unchanged.

## Safety and verification

```text
Versioned curated catalog → validated CLI selector → fixed local host adapter
                          └→ optional MCP stdio tool: list/read bundled catalog
Explicit memory opt-in → bounded note on stdin → local named Markdown entry
```

The CLI has no runtime dependencies or network requests. It uses preflight checks and exclusive creation, refuses conflicting files and nested symlinks, and never installs remote executable skills. Memory is project-local and requires explicit commands. Those are bounded behaviors, not an OS sandbox or OWASP certification; use trusted workspaces and review every change. The stdio plugin reads only packaged catalog files; it cannot access or modify memory.

Build and test a checkout with `npm ci --ignore-scripts && npm test`. The [package workflow](.github/workflows/ci.yml) also packs the repository and invokes the installed binary on Node 22/24 on Linux and Node 24 on Windows and macOS. It checks the installed version against the manifest, validates filtered catalog JSON, installs all packaged entries in a temporary directory, and exercises export and read-only checks. It does not validate native activation in each host.

[Contributing](CONTRIBUTING.md) · [MIT license](LICENSE)

## Catalog index

Search in this page or use `list --search TERM`. Each specialist, domain and chat playbook includes concrete guidance, anti-patterns, verification and an example.

### Core (3)

- [`truthful-mentor`](skills/truthful-mentor/SKILL.md)
- [`principal-engineer`](skills/principal-engineer/SKILL.md)
- [`realtime-workflow`](skills/realtime-workflow/SKILL.md)

### ai-engineering (12)

- [`bounded-structured-generation`](skills/ai-engineering/bounded-structured-generation/SKILL.md)
- [`embeddings-and-reranking`](skills/ai-engineering/embeddings-and-reranking/SKILL.md)
- [`evaluation-dataset-provenance`](skills/ai-engineering/evaluation-dataset-provenance/SKILL.md)
- [`grounded-retrieval-answers`](skills/ai-engineering/grounded-retrieval-answers/SKILL.md)
- [`local-model-discovery`](skills/ai-engineering/local-model-discovery/SKILL.md)
- [`model-cost-and-quota-review`](skills/ai-engineering/model-cost-and-quota-review/SKILL.md)
- [`model-fallback-observability`](skills/ai-engineering/model-fallback-observability/SKILL.md)
- [`prompt-boundary-design`](skills/ai-engineering/prompt-boundary-design/SKILL.md)
- [`provider-capability-matrix`](skills/ai-engineering/provider-capability-matrix/SKILL.md)
- [`runtime-provider-credentials`](skills/ai-engineering/runtime-provider-credentials/SKILL.md)
- [`streaming-response-contract`](skills/ai-engineering/streaming-response-contract/SKILL.md)
- [`tool-permission-gates`](skills/ai-engineering/tool-permission-gates/SKILL.md)

### backend (12)

- [`cache-key-correctness`](skills/backend/cache-key-correctness/SKILL.md)
- [`database-index-planning`](skills/backend/database-index-planning/SKILL.md)
- [`graphql-api-contract`](skills/backend/graphql-api-contract/SKILL.md)
- [`idempotent-mutations`](skills/backend/idempotent-mutations/SKILL.md)
- [`pagination-stability`](skills/backend/pagination-stability/SKILL.md)
- [`queue-worker-reliability`](skills/backend/queue-worker-reliability/SKILL.md)
- [`rate-limit-budgets`](skills/backend/rate-limit-budgets/SKILL.md)
- [`rest-api-contract`](skills/backend/rest-api-contract/SKILL.md)
- [`safe-schema-migrations`](skills/backend/safe-schema-migrations/SKILL.md)
- [`service-layer-boundaries`](skills/backend/service-layer-boundaries/SKILL.md)
- [`strict-payload-validation`](skills/backend/strict-payload-validation/SKILL.md)
- [`webhook-delivery-contract`](skills/backend/webhook-delivery-contract/SKILL.md)

### chat (3)

- [`indian-and-global-context`](skills/chat/indian-and-global-context/SKILL.md)
- [`product-and-business-advisor`](skills/chat/product-and-business-advisor/SKILL.md)
- [`smart-chat-assistant`](skills/chat/smart-chat-assistant/SKILL.md)

### devops-testing (12)

- [`bounded-fixtures-and-benchmarks`](skills/devops-testing/bounded-fixtures-and-benchmarks/SKILL.md)
- [`checks-before-merge`](skills/devops-testing/checks-before-merge/SKILL.md)
- [`container-minimum-runtime`](skills/devops-testing/container-minimum-runtime/SKILL.md)
- [`defensive-regression-testing`](skills/devops-testing/defensive-regression-testing/SKILL.md)
- [`deployment-verification`](skills/devops-testing/deployment-verification/SKILL.md)
- [`observability-signal-selection`](skills/devops-testing/observability-signal-selection/SKILL.md)
- [`offline-and-live-test-separation`](skills/devops-testing/offline-and-live-test-separation/SKILL.md)
- [`release-package-smoke`](skills/devops-testing/release-package-smoke/SKILL.md)
- [`reproducible-ci-matrix`](skills/devops-testing/reproducible-ci-matrix/SKILL.md)
- [`rollbacks-and-feature-flags`](skills/devops-testing/rollbacks-and-feature-flags/SKILL.md)
- [`secrets-in-ci`](skills/devops-testing/secrets-in-ci/SKILL.md)
- [`workflow-trigger-scope`](skills/devops-testing/workflow-trigger-scope/SKILL.md)

### domains (5)

- [`backend-systems`](skills/domains/backend-systems/SKILL.md)
- [`debugging-and-review`](skills/domains/debugging-and-review/SKILL.md)
- [`frontend-ui`](skills/domains/frontend-ui/SKILL.md)
- [`motion-graphics`](skills/domains/motion-graphics/SKILL.md)
- [`security-hardening`](skills/domains/security-hardening/SKILL.md)

### frontend (12)

- [`abortable-data-fetching`](skills/frontend/abortable-data-fetching/SKILL.md)
- [`accessible-async-forms`](skills/frontend/accessible-async-forms/SKILL.md)
- [`accessible-dialog-lifecycle`](skills/frontend/accessible-dialog-lifecycle/SKILL.md)
- [`canvas-frame-time`](skills/frontend/canvas-frame-time/SKILL.md)
- [`client-error-boundaries`](skills/frontend/client-error-boundaries/SKILL.md)
- [`editor-history-and-undo`](skills/frontend/editor-history-and-undo/SKILL.md)
- [`frontend-contrast-and-focus`](skills/frontend/frontend-contrast-and-focus/SKILL.md)
- [`international-ui-layout`](skills/frontend/international-ui-layout/SKILL.md)
- [`react-state-ownership`](skills/frontend/react-state-ownership/SKILL.md)
- [`rendering-performance-budgets`](skills/frontend/rendering-performance-budgets/SKILL.md)
- [`responsive-media-handling`](skills/frontend/responsive-media-handling/SKILL.md)
- [`typed-client-contracts`](skills/frontend/typed-client-contracts/SKILL.md)

### memory (12)

- [`architecture-decision-notes`](skills/memory/architecture-decision-notes/SKILL.md)
- [`brand-memory-notes`](skills/memory/brand-memory-notes/SKILL.md)
- [`fix-history-evidence`](skills/memory/fix-history-evidence/SKILL.md)
- [`memory-conflict-resolution`](skills/memory/memory-conflict-resolution/SKILL.md)
- [`memory-consent`](skills/memory/memory-consent/SKILL.md)
- [`memory-data-minimization`](skills/memory/memory-data-minimization/SKILL.md)
- [`memory-entry-provenance`](skills/memory/memory-entry-provenance/SKILL.md)
- [`memory-redaction-review`](skills/memory/memory-redaction-review/SKILL.md)
- [`memory-removal-and-export`](skills/memory/memory-removal-and-export/SKILL.md)
- [`memory-retrieval-budget`](skills/memory/memory-retrieval-budget/SKILL.md)
- [`memory-tool-boundary`](skills/memory/memory-tool-boundary/SKILL.md)
- [`preference-scope-and-expiry`](skills/memory/preference-scope-and-expiry/SKILL.md)

### security (12)

- [`authentication-session-lifecycle`](skills/security/authentication-session-lifecycle/SKILL.md)
- [`authorization-rbac-boundaries`](skills/security/authorization-rbac-boundaries/SKILL.md)
- [`controlled-outbound-requests`](skills/security/controlled-outbound-requests/SKILL.md)
- [`csrf-defense`](skills/security/csrf-defense/SKILL.md)
- [`dependency-advisory-triage`](skills/security/dependency-advisory-triage/SKILL.md)
- [`jwt-verification-contract`](skills/security/jwt-verification-contract/SKILL.md)
- [`parameterized-database-access`](skills/security/parameterized-database-access/SKILL.md)
- [`safe-error-and-log-review`](skills/security/safe-error-and-log-review/SKILL.md)
- [`safe-output-encoding`](skills/security/safe-output-encoding/SKILL.md)
- [`safe-upload-intake`](skills/security/safe-upload-intake/SKILL.md)
- [`secret-handling-and-rotation`](skills/security/secret-handling-and-rotation/SKILL.md)
- [`security-header-policy`](skills/security/security-header-policy/SKILL.md)

### seo-compliance (12)

- [`auto-seo-and-pages`](skills/seo-compliance/auto-seo-and-pages/SKILL.md)
- [`canonical-and-redirects`](skills/seo-compliance/canonical-and-redirects/SKILL.md)
- [`contact-page-accessibility`](skills/seo-compliance/contact-page-accessibility/SKILL.md)
- [`localized-pages-and-hreflang`](skills/seo-compliance/localized-pages-and-hreflang/SKILL.md)
- [`not-found-and-archives`](skills/seo-compliance/not-found-and-archives/SKILL.md)
- [`privacy-page-facts`](skills/seo-compliance/privacy-page-facts/SKILL.md)
- [`search-console-verification`](skills/seo-compliance/search-console-verification/SKILL.md)
- [`semantic-heading-accessibility`](skills/seo-compliance/semantic-heading-accessibility/SKILL.md)
- [`share-preview-detail`](skills/seo-compliance/share-preview-detail/SKILL.md)
- [`sitemap-and-crawl-policy`](skills/seo-compliance/sitemap-and-crawl-policy/SKILL.md)
- [`structured-data-fact-check`](skills/seo-compliance/structured-data-fact-check/SKILL.md)
- [`terms-page-project-scope`](skills/seo-compliance/terms-page-project-scope/SKILL.md)

### design-foundations (3)

Install the complete color, type and motion reference pack with `open-agent-skills add --category design-foundations`.

- [`color-and-gradient`](skills/design-foundations/color-and-gradient/SKILL.md)
- [`typography-and-style`](skills/design-foundations/typography-and-style/SKILL.md)
- [`motion-pacing-and-physics`](skills/design-foundations/motion-pacing-and-physics/SKILL.md)

### web-design (12)

- [`accessible-component-review`](skills/web-design/accessible-component-review/SKILL.md)
- [`accessible-dark-theme`](skills/web-design/accessible-dark-theme/SKILL.md)
- [`brand-token-audit`](skills/web-design/brand-token-audit/SKILL.md)
- [`business-web-design`](skills/web-design/business-web-design/SKILL.md)
- [`content-first-hero`](skills/web-design/content-first-hero/SKILL.md)
- [`creative-brand-design`](skills/web-design/creative-brand-design/SKILL.md)
- [`design-handoff-spec`](skills/web-design/design-handoff-spec/SKILL.md)
- [`image-provenance-layout`](skills/web-design/image-provenance-layout/SKILL.md)
- [`mobile-safe-area`](skills/web-design/mobile-safe-area/SKILL.md)
- [`motion-accessibility`](skills/web-design/motion-accessibility/SKILL.md)
- [`responsive-editorial-layout`](skills/web-design/responsive-editorial-layout/SKILL.md)
- [`typography-scale`](skills/web-design/typography-scale/SKILL.md)

### workflow-efficiency (12)

- [`bounded-file-reading`](skills/workflow-efficiency/bounded-file-reading/SKILL.md)
- [`clean-pull-request-review`](skills/workflow-efficiency/clean-pull-request-review/SKILL.md)
- [`dependency-change-minimalism`](skills/workflow-efficiency/dependency-change-minimalism/SKILL.md)
- [`documentation-from-evidence`](skills/workflow-efficiency/documentation-from-evidence/SKILL.md)
- [`effective-handoff`](skills/workflow-efficiency/effective-handoff/SKILL.md)
- [`exact-head-ci-verification`](skills/workflow-efficiency/exact-head-ci-verification/SKILL.md)
- [`failure-first-triage`](skills/workflow-efficiency/failure-first-triage/SKILL.md)
- [`minimal-diff`](skills/workflow-efficiency/minimal-diff/SKILL.md)
- [`precise-clarification`](skills/workflow-efficiency/precise-clarification/SKILL.md)
- [`reversible-change-planning`](skills/workflow-efficiency/reversible-change-planning/SKILL.md)
- [`scope-aware-automation`](skills/workflow-efficiency/scope-aware-automation/SKILL.md)
- [`small-atomic-commits`](skills/workflow-efficiency/small-atomic-commits/SKILL.md)
