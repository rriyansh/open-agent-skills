import { createHash } from 'node:crypto';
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
test('list exposes 122 unique skills and still prints the three original modules', () => {
  const index = run('list');
  assert.equal(index.status, 0);
  const names = index.stdout.trim().split('\n');
  assert.equal(names.length, 122);
  assert.equal(new Set(names).size, 122);
  assert.deepEqual(names.slice(0, 3), ['truthful-mentor', 'principal-engineer', 'realtime-workflow']);
  for (const name of names.slice(0, 3)) {
    const result = run('print', name);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /^# /);
    assert.ok(result.stdout.length > 600);
    assert.equal(result.stderr, '');
  }
});
test('version matches the package and lockfile', () => {
  const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url), 'utf8'));
  assert.equal(lock.version, manifest.version);
  assert.equal(lock.packages[''].version, manifest.version);
  const result = run('--version');
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), manifest.version);
});

test('JSON catalog is ordered, filterable, and distinguishes no results from usage errors', () => {
  const all = run('list', '--json');
  assert.equal(all.status, 0);
  const catalog = JSON.parse(all.stdout);
  assert.deepEqual(catalog.map(entry => entry.name), run('list').stdout.trim().split('\n'));
  assert.ok(catalog.every(entry => typeof entry.description === 'string' && entry.description.length > 0));

  const filtered = run('list', '--json', '--category', 'backend', '--search', 'GraphQL');
  assert.equal(filtered.status, 0);
  const matches = JSON.parse(filtered.stdout);
  assert.equal(matches.length, 1);
  assert.equal(matches[0].name, 'graphql-api-contract');
  assert.equal(matches[0].category, 'backend');

  const none = run('list', '--json', '--search', 'this-skill-does-not-exist');
  assert.equal(none.status, 1);
  assert.deepEqual(JSON.parse(none.stdout), []);
  for (const args of [
    ['list', '--search', '  '],
    ['list', '--json', '--json'],
    ['print', 'truthful-mentor', '--json'],
    ['--version', 'extra'],
  ]) assert.equal(run(...args).status, 2);
});

test('catalog search combines words in any order across name, category and description', () => {
  const filtered = run('list', '--json', '--category', 'backend', '--search', 'contract  GRAPHQL bounded backend');
  assert.equal(filtered.status, 0, filtered.stderr);
  assert.deepEqual(JSON.parse(filtered.stdout).map(entry => entry.name), ['graphql-api-contract']);

  const text = run('list', '--search', 'graphql api contract');
  assert.equal(text.status, 0);
  assert.match(text.stdout, /^graphql-api-contract\t/m);

  const none = run('list', '--json', '--search', 'GraphQL definitelymissing1234');
  assert.equal(none.status, 1);
  assert.deepEqual(JSON.parse(none.stdout), []);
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
test('check and repeat add accept CRLF without rewriting an installed skill', t => {
  const dir = workspace(t);
  const flags = ['--target', 'cursor', '--root', dir];
  assert.equal(run('add', 'truthful-mentor', ...flags).status, 0);
  const path = join(dir, '.cursor', 'rules', 'truthful-mentor.mdc');
  const original = readFileSync(path, 'utf8');
  const crlf = original.replace(/\r?\n/g, '\r\n');
  assert.notEqual(original, crlf);
  writeFileSync(path, crlf);
  assert.equal(run('check', 'truthful-mentor', ...flags).status, 0);
  const repeat = run('add', 'truthful-mentor', ...flags);
  assert.equal(repeat.status, 0);
  assert.match(repeat.stdout, /^Unchanged /);
  assert.equal(readFileSync(path, 'utf8'), crlf);

  const edited = crlf + '\r\nProject policy.\r\n';
  writeFileSync(path, edited);
  assert.equal(run('check', 'truthful-mentor', ...flags).status, 1);
  assert.equal(run('add', 'truthful-mentor', ...flags).status, 2);
  assert.equal(readFileSync(path, 'utf8'), edited);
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
test('category exports can coexist without overwriting legacy or edited copies', t => {
  const dir = workspace(t);
  const root = ['--root', dir];
  const exportsDir = join(dir, '.open-agent-skills', 'exports');
  assert.equal(run('export', ...root).status, 0);
  const legacy = readFileSync(join(exportsDir, 'AGENTS.md'), 'utf8');

  for (const category of ['frontend', 'backend']) {
    const args = ['export', '--category', category, '--by-category', ...root];
    assert.equal(run(...args).status, 0);
    const file = join(exportsDir, category, 'AGENTS.md');
    assert.match(run(...args).stdout, /^Unchanged /);
    const content = readFileSync(file, 'utf8');
    const expected = category === 'frontend' ? /# Accessible dialog lifecycle/ : /# Database index planning/i;
    assert.match(content, expected);
    assert.notEqual(content, legacy);
  }

  const backend = join(exportsDir, 'backend', 'AGENTS.md');
  writeFileSync(backend, 'my review edits');
  assert.equal(run('export', '--category', 'backend', '--by-category', ...root).status, 2);
  assert.equal(readFileSync(backend, 'utf8'), 'my review edits');
  assert.equal(readFileSync(join(exportsDir, 'AGENTS.md'), 'utf8'), legacy);
  assert.equal(run('export', '--category', '../other', '--by-category', ...root).status, 2);
  assert.equal(run('list', '--by-category').status, 2);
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
  assert.deepEqual(init.result.serverInfo, { name: 'open-agent-skills', version: run('--version').stdout.trim() });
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
test('JSON check emits an ordered, read-only report for clean and drifting installs', t => {
  const dir = workspace(t);
  const flags = ['--target', 'cursor', '--root', dir];
  assert.equal(run('add', '--category', 'core', ...flags).status, 0);
  const clean = run('check', '--category', 'core', '--json', ...flags);
  assert.equal(clean.status, 0, clean.stderr);
  assert.equal(clean.stderr, '');
  assert.deepEqual(JSON.parse(clean.stdout), [
    { path: '.cursor/rules/truthful-mentor.mdc', status: 'OK' },
    { path: '.cursor/rules/principal-engineer.mdc', status: 'OK' },
    { path: '.cursor/rules/realtime-workflow.mdc', status: 'OK' },
  ]);

  const changed = join(dir, '.cursor', 'rules', 'principal-engineer.mdc');
  const removed = join(dir, '.cursor', 'rules', 'realtime-workflow.mdc');
  writeFileSync(changed, 'project customization');
  rmSync(removed);
  const drift = run('check', '--category', 'core', '--json', ...flags);
  assert.equal(drift.status, 1, drift.stderr);
  assert.equal(drift.stderr, '');
  assert.deepEqual(JSON.parse(drift.stdout).map(row => row.status), ['OK', 'Changed', 'Missing']);
  assert.equal(readFileSync(changed, 'utf8'), 'project customization');
  assert.equal(existsSync(removed), false);

  const invalid = run('check', '--category', 'unknown-category', '--json', ...flags);
  assert.equal(invalid.status, 2);
  assert.equal(invalid.stdout, '');
  assert.match(invalid.stderr, /unknown category/i);
});
test('check refuses symlink parents', { skip: process.platform === 'win32' }, t => {
  const dir = workspace(t);
  const other = workspace(t);
  symlinkSync(other, join(dir, '.agents'), 'dir');
  assert.equal(run('check', '--root', dir).status, 2);
  assert.equal(existsSync(join(other, 'skills')), false);
});

test('specialist categories have concrete and distinct rules, tests and examples', () => {
  const categories = ['ai-engineering', 'backend', 'devops-testing', 'frontend', 'memory', 'security',
    'seo-compliance', 'web-design', 'workflow-efficiency'];
  const examples = new Set();
  for (const category of categories) {
    const names = run('list', '--category', category).stdout.trim().split('\n').map(line => line.split('\t')[0]);
    assert.equal(names.length, 12, category);
    for (const name of names) {
      const source = readFileSync(new URL('../skills/' + category + '/' + name + '/SKILL.md', import.meta.url), 'utf8');
      assert.match(source, /## Rules[\s\S]+## Anti-pattern[\s\S]+## Verify[\s\S]+## Example/);
      const example = source.split('## Example')[1].trim();
      assert.ok(example.length > 50, name);
      assert.ok(!examples.has(example), name);
      examples.add(example);
    }
  }
  assert.equal(examples.size, 108);
  assert.match(run('list', '--search', 'graphql').stdout, /graphql-api-contract/);
  assert.equal(run('list', '--search', 'nomatches1234').status, 1);
  assert.equal(run('list', '--category', '../outside').status, 2);
});
test('batch add installs all 122 skills and category check is read-only', t => {
  const dir = workspace(t);
  const add = run('add', '--all', '--root', dir);
  assert.equal(add.status, 0, add.stderr);
  assert.equal(add.stdout.trim().split('\n').length, 122);
  assert.equal(run('check', '--root', dir).status, 0);
  const subset = workspace(t);
  const command = ['--category', 'web-design', '--target', 'claude', '--root', subset];
  const missing = run('check', ...command);
  assert.equal(missing.status, 1);
  assert.equal(existsSync(join(subset, '.claude')), false);
  assert.equal(run('add', ...command).stdout.trim().split('\n').length, 12);
  assert.equal(run('check', ...command).status, 0);
  const conflict = run('add', '--category', 'web-design', '--all', '--root', dir);
  assert.equal(conflict.status, 2);
});
test('memory is disabled by default and approved notes persist between invocations', t => {
  const dir = workspace(t);
  const record = (note) => spawnSync(process.execPath, [executable, 'memory', 'record', 'decision', '--root', dir], { encoding: 'utf8', input: note, timeout: 10_000 });
  assert.equal(record('Use a fixture.').status, 2);
  assert.equal(existsSync(join(dir, '.openagent')), false);
  assert.equal(run('memory', 'init', '--root', dir).status, 0);
  assert.match(run('memory', 'list', '--root', dir).stdout, /No saved notes/);
  assert.equal(record('Use SQLite until concurrent writes need a server.').status, 0);
  assert.match(record('Use SQLite until concurrent writes need a server.').stdout, /Unchanged/);
  const note = run('memory', 'list', '--root', dir).stdout.trim();
  assert.match(note, /^decision-[a-f0-9]{16}\.md$/);
  assert.match(run('memory', 'read', note, '--root', dir).stdout, /SQLite/);
  assert.equal(record('password: not-a-real-password').status, 2);
  assert.equal(record('x'.repeat(4097)).status, 2);
  assert.equal(run('memory', 'read', '../outside', '--root', dir).status, 2);
});

test('catalog index links all skill markdown files', () => {
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  const links = [...readme.matchAll(/\]\((skills\/[^)]+\/SKILL\.md)\)/g)].map(match => match[1]);
  assert.equal(new Set(links).size, 122);
  for (const link of links) assert.ok(existsSync(new URL('../' + link, import.meta.url)), link);
});

test('domain and chat packs install all eight original additions and print a single playbook', t => {
  const dir = workspace(t);
  const packs = {
    domains: ['backend-systems', 'debugging-and-review', 'frontend-ui', 'motion-graphics', 'security-hardening'],
    chat: ['indian-and-global-context', 'product-and-business-advisor', 'smart-chat-assistant'],
  };
  for (const [category, names] of Object.entries(packs)) {
    const flags = ['--category', category, '--target', 'gemini', '--root', dir];
    const install = run('add', ...flags);
    assert.equal(install.status, 0, install.stderr);
    assert.equal(install.stdout.trim().split('\n').length, names.length);
    for (const name of names) {
      const file = join(dir, '.gemini', 'skills', name, 'SKILL.md');
      const source = readFileSync(file, 'utf8');
      assert.match(source, /## Never[\s\S]+## Verify[\s\S]+## Example/);
      assert.match(source, new RegExp('name: ' + name));
      const plain = run('print', name);
      assert.equal(plain.status, 0);
      assert.match(plain.stdout, /^# /);
      assert.ok(!plain.stdout.startsWith('---'));
    }
    assert.equal(run('check', ...flags).status, 0);
  }
});

test('design foundations can be discovered, installed, and checked without other skills', t => {
  const dir = workspace(t);
  const expected = ['color-and-gradient', 'motion-pacing-and-physics', 'typography-and-style'];
  const flags = ['--category', 'design-foundations'];
  const list = run('list', ...flags);
  assert.equal(list.status, 0, list.stderr);
  assert.deepEqual(list.stdout.trim().split('\n').map(line => line.split('\t')[0]), expected);
  const add = run('add', ...flags, '--root', dir);
  assert.equal(add.status, 0, add.stderr);
  assert.equal(add.stdout.trim().split('\n').length, 3);
  for (const id of expected) {
    const printed = run('print', id);
    assert.equal(printed.status, 0, printed.stderr);
    assert.match(printed.stdout, /## Rules[\s\S]+## Verify[\s\S]+## Example[\s\S]+## Primary references/);
    assert.equal(existsSync(join(dir, '.agents', 'skills', id, 'SKILL.md')), true);
  }
  assert.equal(run('check', ...flags, '--root', dir).status, 0);
});

test('memory quota counts only files that appear in memory list', t => {
  const dir = workspace(t);
  const note = 'Prefer local fixtures.';
  const record = (input) => spawnSync(process.execPath, [executable, 'memory', 'record', 'decision', '--root', dir], {
    encoding: 'utf8', input, timeout: 10_000,
  });
  assert.equal(run('memory', 'init', '--root', dir).status, 0);
  const memory = join(dir, '.openagent', 'memory');
  for (let i = 0; i < 129; i++) writeFileSync(join(memory, 'scratch-' + i + '.txt'), '');
  mkdirSync(join(memory, 'decision-aaaaaaaaaaaaaaaa.md'));
  const first = record(note);
  assert.equal(first.status, 0, first.stderr);
  assert.equal(run('memory', 'list', '--root', dir).stdout.trim().split('\n').length, 1);

  for (let i = 0; i < 127; i++) {
    writeFileSync(join(memory, 'fix-' + i.toString(16).padStart(16, '0') + '.md'), '# existing note\n');
  }
  assert.equal(run('memory', 'list', '--root', dir).stdout.trim().split('\n').length, 128);
  const full = record('Record this only if space is available.');
  assert.equal(full.status, 2);
  assert.match(full.stderr, /Memory is full/);
  assert.match(record(note).stdout, /Unchanged/);
  assert.equal(run('memory', 'list', '--root', dir).stdout.trim().split('\n').length, 128);
});

test('command help shows only relevant usage and never runs the command', t => {
  const root = workspace(t);
  const check = run('check', '--help');
  assert.equal(check.status, 0, check.stderr);
  assert.match(check.stdout, /open-agent-skills check \[SKILL\|--category CATEGORY\]/);
  assert.match(check.stdout, /Exit codes: 0 match, 1 missing or changed, 2 invalid input or blocked path/);
  assert.doesNotMatch(check.stdout, /open-agent-skills export/);
  assert.equal(check.stderr, '');
  const memory = run('memory', '-h');
  assert.equal(memory.status, 0, memory.stderr);
  assert.match(memory.stdout, /Pipe an explicitly approved note/);
  const init = spawnSync(process.execPath, [executable, 'init', '--help'], { cwd: root, encoding: 'utf8', timeout: 10_000 });
  assert.equal(init.status, 0, init.stderr);
  assert.equal(existsSync(join(root, '.open-agent-skills')), false);
  assert.equal(run('no-such-command', '--help').status, 2);
});


test('record recognizes an unchanged CRLF note from a previous day without rewriting it', t => {
  const dir = workspace(t);
  const input = 'Prefer checked-in fixtures.\nKeep the sample portable.';
  const record = () => spawnSync(process.execPath, [
    executable, 'memory', 'record', 'decision', '--root', dir,
  ], { encoding: 'utf8', input, timeout: 10_000 });
  assert.equal(run('memory', 'init', '--root', dir).status, 0);
  assert.equal(record().status, 0);
  const name = run('memory', 'list', '--root', dir).stdout.trim();
  const path = join(dir, '.openagent', 'memory', name);
  const note = readFileSync(path, 'utf8').replace(/Recorded: [^\n]+/, 'Recorded: 2000-01-01')
    .replace(/\n/g, '\r\n');
  writeFileSync(path, note, 'utf8');

  const retry = record();
  assert.equal(retry.status, 0, retry.stderr);
  assert.match(retry.stdout, /Unchanged/);
  assert.equal(readFileSync(path, 'utf8'), note);
});


test('piping equivalent LF and CRLF notes consumes one memory slot', t => {
  const dir = workspace(t);
  const note = 'Prefer portable fixtures.\nRun offline first.';
  const record = input => spawnSync(process.execPath, [
    executable, 'memory', 'record', 'decision', '--root', dir,
  ], { encoding: 'utf8', input, timeout: 10_000 });
  assert.equal(run('memory', 'init', '--root', dir).status, 0);
  const first = record(note.replace(/\n/g, '\r\n'));
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.stdout, /^Wrote /);
  const second = record(note);
  assert.equal(second.status, 0, second.stderr);
  assert.equal(second.stdout, first.stdout.replace(/^Wrote /, 'Unchanged '));
  assert.equal(run('memory', 'list', '--root', dir).stdout.trim().split('\n').length, 1);
});

test('a previously CRLF-hashed memory note keeps its ID and bytes', t => {
  const dir = workspace(t);
  const note = 'Keep checked-in fixtures.\nRun the CLI offline.';
  const windowsNote = note.replace(/\n/g, '\r\n');
  const id = 'decision-' + createHash('sha256').update(windowsNote).digest('hex').slice(0, 16) + '.md';
  const content = '# decision\n\nRecorded: 2000-01-01\n\n## Approved note\n\n' + windowsNote + '\n';
  assert.equal(run('memory', 'init', '--root', dir).status, 0);
  const path = join(dir, '.openagent', 'memory', id);
  writeFileSync(path, content, 'utf8');
  const result = spawnSync(process.execPath, [executable, 'memory', 'record', 'decision', '--root', dir], {
    encoding: 'utf8', input: note, timeout: 10_000,
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Unchanged/);
  assert.equal(run('memory', 'list', '--root', dir).stdout.trim(), id);
  assert.equal(readFileSync(path, 'utf8'), content);
});

test('diff identifies metadata, nested headings, sections and verification changes without leaking local text', t => {
  const dir = workspace(t);
  const name = 'release-package-smoke';
  const path = join(dir, '.agents', 'skills', name, 'SKILL.md');
  const flags = ['--root', dir];
  assert.equal(run('diff', name, ...flags).status, 1);
  assert.equal(JSON.parse(run('diff', name, '--json', ...flags).stdout)[0].status, 'Missing');
  assert.equal(run('add', name, ...flags).status, 0);
  const first = readFileSync(path, 'utf8');
  assert.equal(run('diff', name, ...flags).status, 0);
  const modified = first
    .replace(/^description:.*$/m, 'description: DO_NOT_LEAK_VALUE\nprivate_key_DO_NOT_LEAK: DO_NOT_LEAK_VALUE')
    .replace('## Anti-pattern', '## DO_NOT_LEAK_HEADING\n\n### Duplicate\nSame\n\n### Duplicate\nDifferent')
    .replace('Record exact artifact, tag, installed version and output in CI.',
      '1. DO_NOT_LEAK_STEP\n2. Another verification step\n\n~~~md\n## DO_NOT_LEAK_FENCED_HEADING\n~~~');
  writeFileSync(path, modified);
  const result = run('diff', name, '--json', ...flags);
  assert.equal(result.status, 1, result.stderr);
  assert.equal(result.stderr, '');
  const [row] = JSON.parse(result.stdout);
  assert.equal(row.status, 'Changed');
  const { details } = row;
  assert.ok(details.frontmatter.fields.items.some(d => d.name === 'description' && d.change === 'changed'));
  assert.ok(details.frontmatter.fields.items.some(d => d.name === 'Local field 1' && d.change === 'added'));
  assert.ok(details.headings.items.some(d => d.name.endsWith(' / Anti-pattern') && d.change === 'removed'));
  assert.equal(details.headings.items.filter(d => d.change === 'added').length, 3);
  assert.deepEqual(details.headings.items.filter(d => d.change === 'added').map(d => d.installedLine),
    modified.split('\n').flatMap((line, i) => /^(## DO_NOT_LEAK_HEADING|### Duplicate)$/.test(line) ? [i + 1] : []));
  assert.ok(details.sections.items.some(d => d.name.endsWith(' / Verify') && d.change === 'changed'));
  assert.deepEqual(details.verification.items[0].indices.items.slice(0, 2), [
    { index: 1, change: 'changed' }, { index: 2, change: 'added' },
  ]);
  assert.equal(run('check', name, '--json', ...flags).stdout, result.stdout);
  const human = run('diff', name, ...flags);
  assert.match(human.stdout, /Verification steps in .*Verify: 1 changed, 2 added/);
  assert.doesNotMatch(result.stdout + human.stdout, /DO_NOT_LEAK/);
  assert.equal(readFileSync(path, 'utf8'), modified);
  writeFileSync(path, first.replace('## Verify\n\n', '## Verify\n\n1. New prerequisite\n\n'));
  const [inserted] = JSON.parse(run('diff', name, '--json', ...flags).stdout);
  assert.deepEqual(inserted.details.verification.items[0].indices.items, [{ index: 1, change: 'added' }]);
});

test('diff handles missing and malformed metadata and preserves formatting-only drift', t => {
  const dir = workspace(t);
  const name = 'truthful-mentor';
  const flags = ['--target', 'cursor', '--root', dir];
  const path = join(dir, '.cursor', 'rules', name + '.mdc');
  assert.equal(run('add', name, ...flags).status, 0);
  const first = readFileSync(path, 'utf8');
  const compare = (content, expectedStatus = 1) => {
    writeFileSync(path, content);
    const result = run('diff', name, '--json', ...flags);
    assert.equal(result.status, expectedStatus, result.stderr);
    return JSON.parse(result.stdout)[0];
  };
  assert.equal(compare(first.replace(/\n/g, '\r\n'), 0).status, 'OK');
  assert.equal(compare(first + '\n').details.unclassifiedChange, true);
  assert.equal(compare(first.replace(/^---\n[\s\S]*?\n---\n/, '')).details.frontmatter.installed, 'missing');
  assert.equal(compare(first.replace('alwaysApply: false', 'broken key line')).details.frontmatter.installed, 'malformed');
  assert.equal(compare(first.replace('\n---\n', '\n')).details.frontmatter.installed, 'malformed');
  assert.equal(run('diff', ...flags).status, 2);
  assert.equal(run('diff', 'unknown-bundled-skill', ...flags).status, 2);
});

test('diff refuses a symlinked installed asset', { skip: process.platform === 'win32' }, t => {
  const dir = workspace(t);
  const path = join(dir, '.agents', 'skills', 'truthful-mentor');
  const external = join(dir, 'external.md');
  mkdirSync(path, { recursive: true });
  writeFileSync(external, 'DO_NOT_LEAK_OUTSIDE');
  symlinkSync(external, join(path, 'SKILL.md'));
  const result = run('diff', 'truthful-mentor', '--root', dir, '--json');
  assert.equal(result.status, 2, result.stderr);
  assert.equal(result.stdout, '');
  assert.doesNotMatch(result.stderr, /DO_NOT_LEAK_OUTSIDE/);
});

test('diff recognizes non-Latin Setext headings without exposing local text', t => {
  const dir = workspace(t);
  const name = 'release-package-smoke';
  const path = join(dir, '.agents', 'skills', name, 'SKILL.md');
  assert.equal(run('add', name, '--root', dir).status, 0);
  const local = readFileSync(path, 'utf8') + '\n\nपरीक्षण के परिणाम\n-----------------\n\nLocal details.\n';
  writeFileSync(path, local);
  const result = run('diff', name, '--json', '--root', dir);
  assert.equal(result.status, 1, result.stderr);
  const [row] = JSON.parse(result.stdout);
  assert.deepEqual(row.details.headings.items, [{
    name: 'Local heading 1', change: 'added',
    installedLine: local.split('\n').indexOf('परीक्षण के परिणाम') + 1,
  }]);
  assert.doesNotMatch(result.stdout, /परीक्षण|Local details/);
});
