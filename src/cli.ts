#!/usr/bin/env node
import { body, categoryOf, descriptionOf, matching, names, skill, skillName } from './catalog.ts';
import type { SkillName } from './catalog.ts';
import { apply, check } from './files.ts';
import { memory } from './memory.ts';
import { packageVersion } from './version.ts';

const targets = ['agents', 'claude', 'cursor', 'gemini'] as const;
type Target = typeof targets[number];
const help = `Open Agent Skills

Usage:
  open-agent-skills init [--root DIR]
  open-agent-skills --version
  open-agent-skills list [--category CATEGORY] [--search TERM] [--json]
  open-agent-skills print SKILL
  open-agent-skills add SKILL|--all|--category CATEGORY [--target agents|claude|cursor|gemini] [--root DIR]
  open-agent-skills check [SKILL|--category CATEGORY] [--target agents|claude|cursor|gemini] [--root DIR]
  open-agent-skills export [--category CATEGORY] [--by-category] [--root DIR]
  open-agent-skills memory init|list|read FILE|record KIND [--root DIR]
    Pipe an explicitly approved note on stdin for memory record.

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

function exportsForHost(selected: SkillName[], category?: string) {
  const combined = '# Open Agent Skills\n\nUse a module when explicitly relevant; project and host instructions take precedence.\n\n'
    + selected.map(name => body(name).trimEnd()).join('\n\n---\n\n') + '\n';
  return ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md', '.cursorrules', 'CHAT.md'].map(path => ({
    path: '.open-agent-skills/exports/' + (category ? category + '/' : '') + path,
    contents: combined,
  }));
}

function args(argv: readonly string[]) {
  const command = argv[0];
  const positional: string[] = [];
  let root = process.cwd();
  let target: Target = 'agents';
  let category: string | undefined;
  let search: string | undefined;
  let all = false;
  let json = false;
  let byCategory = false;
  const used = new Set<string>();
  for (let i = 1; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--all') {
      if (all) throw new Error('Repeated option: --all');
      all = true;
    } else if (token === '--json') {
      if (json) throw new Error('Repeated option: --json');
      json = true;
    } else if (token === '--by-category') {
      if (byCategory) throw new Error('Repeated option: --by-category');
      byCategory = true;
    } else if (token && ['--root', '--target', '--category', '--search'].includes(token)) {
      if (used.has(token)) throw new Error('Repeated option: ' + token);
      used.add(token);
      const value = argv[++i];
      if (!value?.trim() || value.startsWith('--')) throw new Error('Missing value for ' + token);
      if (token === '--root') root = value;
      else if (token === '--target') target = targetName(value);
      else if (token === '--category') category = value;
      else search = value;
    } else if (token?.startsWith('-')) {
      throw new Error('Unknown option: ' + token);
    } else if (token !== undefined) positional.push(token);
  }
  const name = command ?? '';
  if (used.has('--target') && !['add', 'check'].includes(name)) throw new Error('--target is only accepted by add and check');
  if (used.has('--root') && !['add', 'check', 'init', 'export', 'memory'].includes(name)) throw new Error('--root is not accepted by ' + name);
  if (category && !['list', 'add', 'check', 'export'].includes(name)) throw new Error('--category is not accepted by ' + name);
  if (search && command !== 'list') throw new Error('--search is only accepted by list');
  if (byCategory && command !== 'export') throw new Error('--by-category is only accepted by export');
  if (json && command !== 'list') throw new Error('--json is only accepted by list');
  if (all && command !== 'add') throw new Error('--all is only accepted by add');
  if ((category && all) || ((category || all) && positional.length)) throw new Error('Choose a single skill selection');
  return { command, positional, root, target, category, search, all, json, byCategory };
}

try {
  const { command, positional, root, target, category, search, all, json, byCategory } = args(process.argv.slice(2));
  const expected = command === 'add' && !category && !all || command === 'print' ? 1 : 0;
  if (command === 'check' || command === 'memory' ? positional.length > (command === 'memory' ? 2 : 1) : positional.length !== expected) {
    throw new Error('Wrong number of arguments; run --help');
  }
  switch (command) {
    case undefined:
    case '--help':
    case '-h':
      console.log(help);
      break;
    case '--version':
      console.log(packageVersion());
      break;
    case 'list': {
      const selected = matching(category, search);
      if (json) console.log(JSON.stringify(selected.map(name => ({
        name, category: categoryOf(name), description: descriptionOf(name),
      }))));
      else {
        for (const name of selected) console.log(category || search ? name + '\t' + categoryOf(name) + '\t' + descriptionOf(name) : name);
      }
      if (selected.length === 0) process.exitCode = 1;
      break;
    }
    case 'print':
      process.stdout.write(body(skillName(positional[0])));
      break;
    case 'init':
      for (const line of apply(root, [{
        path: '.open-agent-skills/README.md',
        contents: '# Open Agent Skills workspace\n\nRun your installed open-agent-skills command with list, add, print or export. No host configuration is modified by init.\n',
      }])) console.log(line);
      break;
    case 'add': {
      const selected = all ? names : category ? matching(category) : [skillName(positional[0])];
      for (const line of apply(root, selected.map(name => dest(name, target)))) console.log(line);
      break;
    }
    case 'check': {
      const selected = positional.length ? [skillName(positional[0])] : matching(category);
      const results = check(root, selected.map(name => dest(name, target)));
      for (const { path, status } of results) console.log(status + ' ' + path);
      if (results.some(result => result.status !== 'OK')) process.exitCode = 1;
      break;
    }
    case 'export': {
      const selectedCategory = category ?? 'core';
      const selected = matching(selectedCategory);
      for (const line of apply(root, exportsForHost(selected, byCategory ? selectedCategory : undefined))) {
        console.log(line);
      }
      break;
    }
    case 'memory':
      for (const line of memory(root, positional[0], positional[1])) console.log(line);
      break;
    default:
      throw new Error('Unknown command: ' + command + '; run --help');
  }
} catch (error) {
  console.error('open-agent-skills: ' + (error instanceof Error ? error.message : String(error)));
  process.exitCode = 2;
}
