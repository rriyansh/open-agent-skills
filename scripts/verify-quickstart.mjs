import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkg = process.argv[2];
assert.ok(pkg, 'Pass an npm package tarball as the first argument.');
const normalize = text => text.replace(/\r\n/g, '\n');
const readme = normalize(readFileSync(new URL('../README.md', import.meta.url), 'utf8'));
const section = readme.split('## Quickstart: pick a task\n')[1]?.split('\n## ')[0];
assert.ok(section, 'README task quickstart is missing.');
const recipes = Array.from(section.matchAll(/^\| ([^|]+?) \| `([a-z0-9-]+)` \| [^|]+ \|$/gm),
  ([, task, id]) => ({ task, id }));
assert.equal(recipes.length, 4);
assert.equal(new Set(recipes.map(({ id }) => id)).size, recipes.length);
assert.ok(recipes.some(({ id }) => section.includes("skill='" + id + "'")));
const sourceCli = new URL('../src/cli.ts', import.meta.url);
const sourceCatalog = spawnSync(process.execPath, [fileURLToPath(sourceCli), 'list', '--json'],
  { encoding: 'utf8', timeout: 15_000 });
assert.equal(sourceCatalog.status, 0, String(sourceCatalog.error ?? sourceCatalog.stderr));
const expectedCatalog = JSON.parse(sourceCatalog.stdout);
const root = mkdtempSync(join(tmpdir(), 'open-agent-skills-quickstart-'));
const invoke = (cwd, ...args) => {
  const result = spawnSync('bash', ['-c', 'exec npx --yes --package="$1" open-agent-skills "${@:2}"', 'npx', pkg, ...args], { cwd, encoding: 'utf8' });
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  return result.stdout;
};
try {
  const packagedCatalog = JSON.parse(invoke(root, 'list', '--json'));
  assert.deepEqual(packagedCatalog, expectedCatalog, 'The tarball catalog does not match the source catalog.');
  console.log('Verified packaged catalog: ' + expectedCatalog.length + ' skills');
  for (const { task, id } of recipes) {
    const dir = join(root, id);
    mkdirSync(dir);
    const preview = invoke(dir, 'print', id);
    assert.match(preview, /^# \S+/, task);
    assert.deepEqual(readdirSync(dir), [], task);
    invoke(dir, 'add', id);
    assert.deepEqual(readdirSync(dir), ['.agents'], task);
    const skills = join(dir, '.agents', 'skills');
    assert.deepEqual(readdirSync(skills), [id], task);
    const installed = join(skills, id, 'SKILL.md');
    const before = readFileSync(installed);
    assert.ok(normalize(before.toString('utf8')).includes('name: ' + id + '\n'), task);
    assert.ok(normalize(before.toString('utf8')).endsWith(normalize(preview)), task);
    invoke(dir, 'check', id);
    assert.deepEqual(readFileSync(installed), before, task);
    console.log('Verified: ' + task);
  }
} finally {
  rmSync(root, { recursive: true, force: true });
}
