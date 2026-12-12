import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const executable = fileURLToPath(new URL('../dist/cli.js', import.meta.url));
const mcp = fileURLToPath(new URL('../dist/mcp.js', import.meta.url));
function run(...args) {
  return spawnSync(process.execPath, [executable, ...args], { encoding: 'utf8', timeout: 10_000 });
}
function workspace(t) {
  const dir = mkdtempSync(join(tmpdir(), 'open-agent-skills-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
test('list and print expose all three real modules without loading project files', () => {
  const index = run('list');
  assert.equal(index.status, 0);
  const names = index.stdout.trim().split('\n');
  assert.deepEqual(names, ['truthful-mentor', 'principal-engineer', 'realtime-workflow']);
  for (const name of names) {
    const result = run('print', name);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /^# /);
    assert.ok(result.stdout.length > 600);
    assert.equal(result.stderr, '');
  }
});
test('init only writes a workspace guide and is idempotent', t => {
  const dir = workspace(t);
  assert.match(run('init', '--root', dir).stdout, /Wrote/);
  assert.match(run('init', '--root', dir).stdout, /Unchanged/);
  assert.equal(existsSync(join(dir, 'AGENTS.md')), false);
});
test('install targets use the house directory and are idempotent', t => {
  const dir = workspace(t);
  for (const target of ['agents', 'claude', 'gemini', 'cursor']) {
    assert.equal(run('add', 'truthful-mentor', '--target', target, '--root', dir).status, 0);
    assert.match(run('add', 'truthful-mentor', '--target', target, '--root', dir).stdout, /Unchanged/);
    const path = target === 'cursor' ? '.cursor/rules/truthful-mentor.mdc' : '.' + target + '/skills/truthful-mentor/SKILL.md';
    const contents = readFileSync(join(dir, path), 'utf8');
    assert.match(contents, target === 'cursor' ? /alwaysApply: false/ : /name: truthful-mentor/);
  }
});
test('export creates review copies and preserves existing root policy', t => {
  const dir = workspace(t);
  writeFileSync(join(dir, 'AGENTS.md'), 'project owner');
  const result = run('export', '--root', dir);
  assert.equal(result.status, 0);
  for (const name of ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md', '.cursorrules', 'CHAT.md']) {
    const result = readFileSync(join(dir, '.open-agent-skills', 'exports', name), 'utf8');
    assert.match(result, /# Principal engineer/);
  }
  assert.equal(readFileSync(join(dir, 'AGENTS.md'), 'utf8'), 'project owner');
});
test('refuses overwrite and validates all export destinations before writing', t => {
  const dir = workspace(t);
  const exportsDir = join(dir, '.open-agent-skills', 'exports');
  mkdirSync(exportsDir, { recursive: true });
  writeFileSync(join(exportsDir, 'CLAUDE.md'), 'existing owner policy');
  assert.equal(run('export', '--root', dir).status, 2);
  assert.equal(existsSync(join(exportsDir, 'AGENTS.md')), false);
  assert.equal(readFileSync(join(exportsDir, 'CLAUDE.md'), 'utf8'), 'existing owner policy');
});
test('rejects symlink components without touching target', { skip: process.platform === 'win32' }, t => {
  const dir = workspace(t);
  const other = workspace(t);
  symlinkSync(other, join(dir, '.agents'), 'dir');
  assert.equal(run('add', 'truthful-mentor', '--root', dir).status, 2);
  assert.equal(existsSync(join(other, 'skills')), false);
});
test('invalid CLI input fails before writing', t => {
  const dir = workspace(t);
  for (const args of [
    ['add', '../unknown', '--root', dir],
    ['add', 'truthful-mentor', '--target', 'unknown', '--root', dir],
    ['add', 'truthful-mentor', '--root', dir, '--root', dir],
    ['list', '--root', dir],
    ['print'],
  ]) assert.equal(run(...args).status, 2);
  assert.equal(existsSync(join(dir, '.agents')), false);
});
test('stdio MCP handshake, catalog, valid reads and rejected arbitrary paths', () => {
  const messages = [
    { id: 0, method: 'tools/list' },
    { id: 1, method: 'initialize', params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'test', version: '1' } } },
    { method: 'notifications/initialized' },
    { id: 2, method: 'tools/list' },
    { id: 3, method: 'tools/call', params: { name: 'list_bundled_skills', arguments: {} } },
    { id: 4, method: 'tools/call', params: { name: 'read_bundled_skill', arguments: { name: 'principal-engineer' } } },
    { id: 5, method: 'tools/call', params: { name: 'read_bundled_skill', arguments: { name: '../../other' } } },
  ];
  const oversized = ' '.repeat(65_537);
  const input = [oversized, ...messages.map(message => JSON.stringify({ jsonrpc: '2.0', ...message }))].join('\n') + '\n';
  const p = spawnSync(process.execPath, [mcp], { encoding: 'utf8', input, timeout: 10_000 });
  assert.equal(p.status, 0);
  assert.equal(p.stderr, '');
  const [large, notReady, init, list, names, read, invalid] = p.stdout.trim().split('\n').map(line => JSON.parse(line));
  assert.equal(large.error.code, -32600);
  assert.equal(notReady.error.code, -32000);
  assert.equal(init.result.protocolVersion, '2025-11-25');
  assert.equal(list.result.tools.length, 2);
  assert.match(names.result.content[0].text, /realtime-workflow/);
  assert.match(read.result.content[0].text, /name: principal-engineer/);
  assert.equal(invalid.error.code, -32602);
});

test('check reports matches, missing files, and local edits without writing', t => {
  const dir = workspace(t);
  const initial = run('check', '--root', dir);
  assert.equal(initial.status, 1);
  assert.match(initial.stdout, /Missing .*truthful-mentor/);
  assert.equal(existsSync(join(dir, '.agents')), false);

  const flags = ['--target', 'claude', '--root', dir];
  assert.equal(run('add', 'truthful-mentor', ...flags).status, 0);
  const matched = run('check', 'truthful-mentor', ...flags);
  assert.equal(matched.status, 0);
  assert.match(matched.stdout, /OK .*truthful-mentor/);
  const path = join(dir, '.claude', 'skills', 'truthful-mentor', 'SKILL.md');
  writeFileSync(path, 'my project policy');
  const drifted = run('check', ...flags);
  assert.equal(drifted.status, 1);
  assert.match(drifted.stdout, /Changed .*truthful-mentor/);
  assert.match(drifted.stdout, /Missing .*principal-engineer/);
  assert.equal(readFileSync(path, 'utf8'), 'my project policy');
  assert.equal(run('check', '../outside', ...flags).status, 2);
});
test('check refuses symlink parents', { skip: process.platform === 'win32' }, t => {
  const dir = workspace(t);
  const other = workspace(t);
  symlinkSync(other, join(dir, '.agents'), 'dir');
  assert.equal(run('check', '--root', dir).status, 2);
  assert.equal(existsSync(join(other, 'skills')), false);
});
