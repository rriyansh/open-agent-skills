#!/usr/bin/env node
// A read-only local catalog using JSON-RPC over MCP stdio.
import { names, skill, skillName } from './catalog.ts';
import { packageVersion } from './version.ts';

const serverVersion = packageVersion();

const versions = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const tools = [
  { name: 'list_bundled_skills', description: 'List the Markdown modules bundled with Open Agent Skills.', inputSchema: { type: 'object', properties: {}, additionalProperties: false }, annotations: { readOnlyHint: true } },
  { name: 'read_bundled_skill', description: 'Read the Markdown source of a bundled module. This never installs or activates instructions.', inputSchema: { type: 'object', properties: { name: { type: 'string', enum: names } }, required: ['name'], additionalProperties: false }, annotations: { readOnlyHint: true } },
];
let ready = false;
let negotiated = false;
function object(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
}
function send(value: unknown) {
  process.stdout.write(JSON.stringify(value) + '\n');
}
function error(id: unknown, code: number, message: string) {
  send({ jsonrpc: '2.0', id, error: { code, message } });
}
function dispatch(line: Buffer) {
  let request: Record<string, unknown> | null;
  try {
    request = object(JSON.parse(line.toString('utf8')));
  } catch {
    error(null, -32700, 'Parse error');
    return;
  }
  const id = request?.id;
  if (!request || request.jsonrpc !== '2.0' || typeof request.method !== 'string' ||
      (id !== undefined && typeof id !== 'string' && !Number.isInteger(id))) {
    error(null, -32600, 'Invalid request');
    return;
  }
  if (id === undefined) {
    if (request.method === 'notifications/initialized' && negotiated) ready = true;
    return;
  }
  const result = (value: unknown) => send({ jsonrpc: '2.0', id, result: value });
  const params = object(request.params);
  switch (request.method) {
    case 'ping':
      result({});
      return;
    case 'initialize': {
      const protocolVersion = params?.protocolVersion;
      if (negotiated || typeof protocolVersion !== 'string' || !object(params?.clientInfo) || !object(params?.capabilities)) {
        error(id, -32602, 'Expected one valid initialize request');
        return;
      }
      negotiated = true;
      result({
        protocolVersion: versions.includes(protocolVersion) ? protocolVersion : versions[0],
        capabilities: { tools: {} },
        serverInfo: { name: 'open-agent-skills', version: serverVersion },
      });
      return;
    }
  }
  if (!ready) {
    error(id, -32000, 'Server not initialized');
    return;
  }
  if (request.method === 'tools/list') {
    result({ tools });
  } else if (request.method === 'tools/call') {
    const args = object(params?.arguments);
    if (params?.name === 'list_bundled_skills' &&
        (params.arguments === undefined || (args && Object.keys(args).length === 0))) {
      result({ content: [{ type: 'text', text: names.join('\n') }] });
    } else if (params?.name === 'read_bundled_skill' && args && Object.keys(args).length === 1 &&
               typeof args.name === 'string' && (names as readonly string[]).includes(args.name)) {
      try {
        result({ content: [{ type: 'text', text: skill(skillName(args.name)) }] });
      } catch {
        result({ isError: true, content: [{ type: 'text', text: 'Could not read bundled skill.' }] });
      }
    } else {
      error(id, -32602, 'Unknown tool or invalid arguments');
    }
  } else {
    error(id, -32601, 'Method not found');
  }
}

// MCP stdio uses one message per line. Retain at most 64 KiB until the delimiter.
const limit = 64 * 1024;
let fragments: Buffer[] = [];
let offset = 0;
let discarded = false;
process.stdin.on('data', (chunk: Buffer) => {
  for (let start = 0; start < chunk.length;) {
    const newline = chunk.indexOf(10, start);
    const end = newline === -1 ? chunk.length : newline;
    const part = chunk.subarray(start, end);
    if (!discarded) {
      offset += part.length;
      if (offset > limit) { discarded = true; fragments = []; }
      else if (part.length) fragments.push(part);
    }
    if (newline === -1) break;
    if (discarded) error(null, -32600, 'Message too large');
    else if (offset > 0) dispatch(Buffer.concat(fragments, offset));
    discarded = false;
    fragments = [];
    offset = 0;
    start = newline + 1;
  }
});
