#!/usr/bin/env node
import { body, names, skill, skillName } from './catalog.js';
import type { SkillName } from './catalog.js';
import { apply, check } from './files.js';

const targets = ['agents', 'claude', 'cursor', 'gemini'] as const;
type Target = typeof targets[number];
const help = `Open Agent Skills

Usage:
  open-agent-skills init [--root DIR]
  open-agent-skills list
  open-agent-skills print SKILL
  open-agent-skills add SKILL [--target agents|claude|cursor|gemini] [--root DIR]
  open-agent-skills check [SKILL] [--target agents|claude|cursor|gemini] [--root DIR]
  open-agent-skills export [--root DIR]

No downloads, credentials, shell execution, or automatic overwrites.`;

function targetName(val: string): Target {
  if (!(targets as readonly string[]).includes(val)) throw new Error('Unknown target: ' + val);
  return val as Target;
}

function dest(name: SkillName, target: Target) {
  return target === 'cursor'
    ? { path: '.cursor/rules/' + name + '.mdc', contents: cursor(name) }
    : { path: '.' + target + '/skills/' + name + '/SKILL.md', contents: skill(name) };
}

function cursor(name: SkillName): string {
  return '---\ndescription: ' + name + ' from Open Agent Skills (invoke explicitly)\nalwaysApply: false\n---\n\n' + body(name);
}

function exportsForHost() {
  const combined = '# Open Agent Skills\n\nUse a module when explicitly relevant; project and host instructions take precedence.\n\n'
    + names.map(name => body(name).trimEnd()).join('\n\n---\n\n') + '\n';
  return ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md', '.cursorrules', 'CHAT.md'].map(path => ({
    path: '.open-agent-skills/exports/' + path,
    contents: combined,
  }));
}

function args(argv: readonly string[]) {
  const command = argv[0];
  const positional: string[] = [];
  let root = process.cwd();
  let target: Target = 'agents';
  const used = new Set<string>();
  for (let i = 1; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--root' || token === '--target') {
      if (used.has(token)) throw new Error('Repeated option: ' + token);
      used.add(token);
      const value = argv[++i];
      if (!value || value.startsWith('--')) throw new Error('Missing value for ' + token);
      if (token === '--root') root = value;
      else target = targetName(value);
    } else if (token?.startsWith('-')) {
      throw new Error('Unknown option: ' + token);
    } else if (token !== undefined) positional.push(token);
  }
  if (used.has('--target') && !['add', 'check'].includes(command ?? '')) throw new Error('--target is only accepted by add and check');
  if (used.has('--root') && !['add', 'check', 'init', 'export'].includes(command ?? '')) {
    throw new Error('--root is only accepted by add, check, init and export');
  }
  return { command, positional, root, target };
}

try {
  const { command, positional, root, target } = args(process.argv.slice(2));
  const expected = command === 'add' || command === 'print' ? 1 : 0;
  if (command === 'check' ? positional.length > 1 : positional.length !== expected) {
    throw new Error('Wrong number of arguments; run --help');
  }
  switch (command) {
    case undefined:
    case '--help':
    case '-h':
      console.log(help);
      break;
    case 'list':
      console.log(names.join('\n'));
      break;
    case 'print':
      process.stdout.write(body(skillName(positional[0])));
      break;
    case 'init':
      for (const line of apply(root, [{
        path: '.open-agent-skills/README.md',
        contents: '# Open Agent Skills workspace\n\nRun your installed open-agent-skills command with list, add, print or export. No host configuration is modified by init.\n',
      }])) console.log(line);
      break;
    case 'add':
      for (const line of apply(root, [dest(skillName(positional[0]), target)])) console.log(line);
      break;
    case 'check': {
      const selected = positional.length ? [skillName(positional[0])] : names;
      const results = check(root, selected.map(name => dest(name, target)));
      for (const { path, status } of results) console.log(status + ' ' + path);
      if (results.some(result => result.status !== 'OK')) process.exitCode = 1;
      break;
    }
    case 'export':
      for (const line of apply(root, exportsForHost())) console.log(line);
      break;
    default:
      throw new Error('Unknown command: ' + command + '; run --help');
  }
} catch (error) {
  console.error('open-agent-skills: ' + (error instanceof Error ? error.message : String(error)));
  process.exitCode = 2;
}
