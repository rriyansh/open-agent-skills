# Open Agent Skills

**Give your coding agent a playbook, not a pep talk.** Three project-scoped instructions help an agent challenge weak plans, trace real contracts, and verify the code it ships.

![Terminal preview: Open Agent Skills reports an edited local skill without overwriting it](docs/install-check.svg)

## Try it in 30 seconds

From your project directory with **Node.js 22+**, run the source installer:

```sh
npx --yes --package='git+https://github.com/rriyansh/open-agent-skills.git#main' open-agent-skills add principal-engineer
```

This writes one file: `.agents/skills/principal-engineer/SKILL.md`. To install for Claude Code, add `--target claude`; for Cursor, use `--target cursor`. Fresh package acquisition needs internet and may take longer than 30 seconds. For repeatable installs, replace `main` with a reviewed commit. This is Git-source `npx`, not an npm registry package.

Try this in a supported host: “Use principal-engineer. Trace the failing request from the UI through validation and the handler. Show the first contract mismatch before proposing a patch.”

## What actually changes

The examples are short, illustrative responses, not transcripts or benchmark claims.

| Without a playbook | With a playbook |
| --- | --- |
| “Sure, I'll add a queue.” | “Not yet. First measure whether wait time or execution time causes missed deadlines. If work is slow, a queue won't fix the bottleneck. What deadline are jobs missing?” |
| “The timeout needs a bigger number.” | “The API contract is seconds; the UI passes it through as milliseconds. Normalize once in the adapter. Add a one-second boundary test and a cancellation check.” |
| “Build fixed and ready.” | “The build passed locally. The hosted Windows job failed before tests because the fixture assumes POSIX paths. Main is unchanged.” |

| Playbook | When to use |
| --- | --- |
| [Truthful Mentor](skills/truthful-mentor/SKILL.md) | Challenge an architectural assumption, product bet, or shortcut before committing to it. |
| [Principal Engineer](skills/principal-engineer/SKILL.md) | Trace an end-to-end contract and review every changed line for correctness, defensive risks, and workflow regressions. |
| [Realtime Workflow](skills/realtime-workflow/SKILL.md) | Deliver in reversible steps; distinguish local tests, exact-head CI, merge, release, and live deployment. |

## Supported install formats

| Host | This project writes | How to use it |
| --- | --- | --- |
| Codex | `.agents/skills/NAME/SKILL.md` (default; `--target agents`) | Discover and invoke from the project. |
| Claude Code | `.claude/skills/NAME/SKILL.md` (`--target claude`) | Discover and invoke from the project. |
| Gemini CLI | `.gemini/skills/NAME/SKILL.md` (`--target gemini`) | Confirm with `/skills list`. |
| Cursor | `.cursor/rules/NAME.mdc` (`--target cursor`) | Apply the rule explicitly; it isn't always-on. |
| Windsurf, Cline, ChatGPT, and other chat surfaces | **Paste-only in this release** | Use `print SKILL`, then review and paste the text. No native install or account changes are made for these hosts. |

Compatibility means the CLI writes the documented format. Automated tests validate the files and commands, not activation in each commercial client. See [host documentation and optional MCP setup](docs/compatibility.md).

## CLI reference

Use the same source `npx` prefix from the quickstart, or run the built CLI from a checkout.

| Command | Result |
| --- | --- |
| `init [--root DIR]` | Writes a local usage guide. Doesn't activate a skill. |
| `list` / `print SKILL` | Lists bundled skills or prints a single playbook body for paste-only use. |
| `add SKILL [--target TARGET] [--root DIR]` | Creates one target file. An identical existing file is a no-op; a customized file is not overwritten. |
| `check [SKILL] [--target TARGET] [--root DIR]` | Reports `OK`, `Missing`, or `Changed` for one or all bundled skills; writes nothing. |
| `export [--root DIR]` | Creates review copies under `.open-agent-skills/exports/`: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursorrules`, and `CHAT.md`. |

`check` returns **0** for all exact matches, **1** for a missing or changed file, and **2** for invalid input or blocked paths. “Changed” can mean an intentional edit. Review it rather than trying to force an overwrite. Other commands return **0** for success or **2** for an error.

## Architecture and safety

```text
Bundled SKILL.md catalog
    ├── CLI argument checks → host adapter → read-only check / exclusive file create
    ├── print/export → reviewed Markdown copies
    └── optional MCP stdio → list/read bundled catalog only
```

The CLI has no runtime dependencies. Fixed, local adapters select output paths from bundled names. Installs reject nested symlinks and conflicting files, and use exclusive creation. Run only in a trusted workspace; these checks aren't a sandbox for hostile concurrent filesystem activity. The optional MCP server is explicitly configured by the user, does not execute commands, and never reads arbitrary project files.

Playbooks guide decisions; they don't grant tool permissions or guarantee safe, correct output. Verify real actions separately.

## Develop and verify

```sh
git clone https://github.com/rriyansh/open-agent-skills.git
cd open-agent-skills
npm ci --ignore-scripts
npm test
node dist/cli.js check --root .
npm pack
```

The example `check` returns **1** on a clean checkout until you install the skills. CI builds TypeScript, runs behavioral tests, and launches the package through npm's actual bin shim on Linux, macOS, and Windows.

[Contributing](CONTRIBUTING.md) · [MIT license](LICENSE)
