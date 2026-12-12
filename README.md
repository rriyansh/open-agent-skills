# Open Agent Skills

Three portable, reviewed AI-agent instruction modules and a key-free Node.js CLI to install, print, or export them. Nothing runs in the background. The optional local MCP server only exposes the bundled catalog.

| Module | What it helps with |
| --- | --- |
| [Truthful Mentor](skills/truthful-mentor/SKILL.md) | Test assumptions, distinguish facts from guesses, and ask before consequential builds. |
| [Principal Engineer](skills/principal-engineer/SKILL.md) | Trace real entry points and data contracts; make surgical, verified changes. |
| [Realtime Workflow](skills/realtime-workflow/SKILL.md) | Finish authorized work in observable steps with honest progress and evidence. |

## Quickstart

Use Node.js 22 or newer. The npm package has no runtime dependencies. These commands install from GitHub source, **not the npm registry**:

```sh
npx --yes --package='git+https://github.com/rriyansh/open-agent-skills.git#main' open-agent-skills list
npx --yes --package='git+https://github.com/rriyansh/open-agent-skills.git#main' open-agent-skills init
npx --yes --package='git+https://github.com/rriyansh/open-agent-skills.git#main' open-agent-skills add truthful-mentor --target claude
```

Pin a tag or commit you reviewed in place of `main`. `--yes` tells npm to acquire the named package; it does not approve any agent action. Online package acquisition needs npm's and GitHub's network access. Running the installed CLI thereafter needs no network, API key, or service.

| Command | Result |
| --- | --- |
| `init [--root DIR]` | Writes a guide under `.open-agent-skills/`; never activates a skill. |
| `list` | Lists available bundled names. |
| `print SKILL` | Prints the Markdown body for copy-and-paste. |
| `add SKILL [--target TARGET] [--root DIR]` | Installs one instruction file for a selected project target (default `agents`). |
| `export [--root DIR]` | Writes reviewed copies under `.open-agent-skills/exports/`: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursorrules`, and `CHAT.md`. |

A differing existing file is never silently replaced. Repeating the same installation is safe. Use your own diff review when updating a customized file.

## Pick a target

| Target | Output | Typical use |
| --- | --- | --- |
| `agents` | `.agents/skills/NAME/SKILL.md` | Project-scoped Agent Skills hosts, including Codex. |
| `claude` | `.claude/skills/NAME/SKILL.md` | Claude Code project skill. |
| `gemini` | `.gemini/skills/NAME/SKILL.md` | Gemini CLI project skill. |
| `cursor` | `.cursor/rules/NAME.mdc` | Optional project rule, not an always-on rule. |

Host support and permissions vary, so check the host's installed version and reload or discover the skill if necessary. For Windsurf, Cline, ordinary chat, or another host, use `print` to paste a single module or review the exported files before adopting the host's own format. The legacy `.cursorrules` export is a compatibility copy, not the preferred Cursor installation. Text cannot grant tool permissions or force host compliance. [Client and plugin guide](docs/compatibility.md).

## Development

```sh
git clone https://github.com/rriyansh/open-agent-skills.git
cd open-agent-skills
npm ci --ignore-scripts
npm test
node dist/cli.js list
npm pack
```

See [contributing](CONTRIBUTING.md). The CLI validates bundled names and targets, derives destination paths locally, refuses nested symlinks, and uses exclusive writes. It isn't a sandbox for hostile processes modifying a workspace concurrently; only run it in a workspace you trust.

[MIT License](LICENSE).
