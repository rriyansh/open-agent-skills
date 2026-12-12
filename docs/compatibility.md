# Compatibility and local plugin

## Client instructions

- [OpenAI Codex skills](https://developers.openai.com/codex/skills/): project discovery supports `.agents/skills`; check your version for discovery precedence.
- [Claude Code skills](https://code.claude.com/docs/en/skills): project skills are under `.claude/skills`; existing project instructions still take precedence.
- [Gemini CLI skills](https://geminicli.com/docs/cli/tutorials/skills-getting-started/): use `/skills list` in an interactive session to confirm discovery.
- [Cursor project rules](https://cursor.com/docs/context/rules): select the installed rule explicitly where appropriate.
- Other interfaces need their own equivalent integration. Copy `print SKILL` into an ordinary chat if the host accepts only text. No browser or account installation is performed.

## Optional read-only MCP catalog

Clone this trusted repository at a revision you have reviewed and run `npm ci --ignore-scripts && npm run build`. In your host's local MCP settings, register a stdio server running:

```sh
node /absolute/path/to/open-agent-skills/dist/mcp.js
```

[Example config](../plugins/stdio.example.json). The nesting / key names depend on your host; adapt the command and args rather than replacing an existing config. Installing a skill with `add` does not turn on an MCP server.

The server exposes `list_bundled_skills` and `read_bundled_skill`. It reads only built-in catalog files, doesn't install anything, and does not execute commands, use the network, or read project files. It uses JSON-RPC over MCP stdio with a 64 KiB request limit, supports initialization and discovery, and does not implement resources, prompts, HTTP or streaming inference. Tool responses contain data; review any instructions before applying them. No third-party service runs as part of this example.
