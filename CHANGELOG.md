# Changelog

## Unreleased

- Show command-specific usage with `COMMAND --help` or `COMMAND -h` without performing the command.

- Make catalog searches match all words in any order across skill names, categories, and descriptions.

- Use `export --by-category` to write multiple category review packs side by side without changing the default export path.

- Report the installed package version in the MCP handshake, matching `--version`.

- Treat CRLF and LF as equivalent in installed playbooks so a Windows Git checkout does not falsely report drift. Preserve the existing line endings and refuse real edits.

- Count only saved notes toward the project memory limit; unrelated files and folders no longer prevent recording.

- Run the unchanged CLI directly from a reviewed source checkout with Node 22.18+ (22.x) or Node 24+, without npm or compiler downloads.

## 0.2.0

- Add `list --json` for scripting. Existing category and search filters apply to the JSON output. Empty results are an empty array and exit status 1.
- Add `--version` to identify the installed build.
- Reject whitespace-only options instead of silently treating a blank search as unfiltered.
- Bundle the design foundations pack from main: color and gradients, typography, and motion pacing. The catalog now includes 122 playbooks.

## 0.1.0

- Initial release of the local skills catalog and installer.
