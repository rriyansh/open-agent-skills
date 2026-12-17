#!/usr/bin/env node
import { body, categoryOf, descriptionOf, matching, names, skill, skillName } from './catalog.ts';
import type { SkillName } from './catalog.ts';
import { apply, check } from './files.ts';
import { memory } from './memory.ts';
import { packageVersion } from './version.ts';

const targets = ['agents', 'claude', 'cursor', 'gemini'] as const;
type Target = typeof targets[number];
const usage = {
  init: 'init [--root DIR]',
  '--version': '--version',
  list: 'list [--category CATEGORY] [--search TERM] [--json]',
  print: 'print SKILL',
  add: 'add SKILL|--all|--category CATEGORY [--target agents|claude|cursor|gemini] [--root DIR]',
  check: 'check [SKILL|--category CATEGORY] [--target agents|claude|cursor|gemini] [--root DIR] [--json]',
  diff: 'diff SKILL [--target agents|claude|cursor|gemini] [--root DIR] [--json]',
  export: 'export [--category CATEGORY] [--by-category] [--root DIR]',
  memory: 'memory init|list|read FILE|record KIND [--root DIR]',
};
const commandDetails = {
  init: 'Create a workspace guide without changing host configuration.',
  list: 'Search the bundled catalog. Exit codes: 0 matches, 1 no matches, 2 invalid input.',
  print: 'Print a single bundled playbook to stdout without installing it.',
  add: 'Install bundled playbooks without replacing custom edits.',
  check: 'Compare installed playbooks without changing files. With no selector, check the full catalog for the chosen target. Use --json for path, status and drift details. Exit codes: 0 match, 1 missing or changed, 2 invalid input or blocked path.',
  diff: 'Explain drift in one installed skill. Exit codes: 0 match, 1 missing or changed, 2 invalid input or blocked path.',
  export: 'Write review copies separately from your project instructions. Use --by-category to keep category packs side by side.',
  memory: 'Pipe an explicitly approved note on standard input for memory record. Supported kinds: preference, brand, decision, fix.',
};
const help = 'Open Agent Skills\n\nUsage:\n'
  + Object.values(usage).map(line => '  open-agent-skills ' + line).join('\n')
  + '\n\nRun open-agent-skills COMMAND --help for command details.'
  + '\nNo downloads, credentials, shell execution, or automatic overwrites.';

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
  if (used.has('--target') && !['add', 'check', 'diff'].includes(name)) throw new Error('--target is only accepted by add, check and diff');
  if (used.has('--root') && !['add', 'check', 'diff', 'init', 'export', 'memory'].includes(name)) throw new Error('--root is not accepted by ' + name);
  if (category && !['list', 'add', 'check', 'export'].includes(name)) throw new Error('--category is not accepted by ' + name);
  if (search && command !== 'list') throw new Error('--search is only accepted by list');
  if (byCategory && command !== 'export') throw new Error('--by-category is only accepted by export');
  if (json && !['list', 'check', 'diff'].includes(name)) throw new Error('--json is only accepted by list, check and diff');
  if (all && command !== 'add') throw new Error('--all is only accepted by add');
  if ((category && all) || ((category || all) && positional.length)) throw new Error('Choose a single skill selection');
  return { command, positional, root, target, category, search, all, json, byCategory };
}

function main(argv: readonly string[]) {
  const [requested, flag] = argv;
  if (requested && argv.length === 2 && (flag === '--help' || flag === '-h') && Object.hasOwn(commandDetails, requested)) {
    const name = requested as keyof typeof commandDetails;
    console.log('Usage: open-agent-skills ' + usage[name] + '\n\n' + commandDetails[name]);
    return;
  }
  const { command, positional, root, target, category, search, all, json, byCategory } = args(argv);
  const expected = command === 'add' && !category && !all || command === 'print' || command === 'diff' ? 1 : 0;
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
    case 'diff':
    case 'check': {
      const selected = positional.length ? [skillName(positional[0])] : matching(category);
      const results = check(root, selected.map(name => dest(name, target)), json || command === 'diff');
      if (json) console.log(JSON.stringify(results));
      else for (const { path, status, details } of results) {
        console.log(status + ' ' + path);
        if (details) {
          const rows = [
            ['Section', details.sections],
            ['Heading', details.headings],
            ['Frontmatter field', details.frontmatter.fields],
          ] as const;
          for (const [kind, { items, omitted }] of rows) {
            for (const { name, change, installedLine } of items) {
              console.log('  ' + kind + ' ' + change + ': ' + name + (installedLine ? ' (line ' + installedLine + ')' : ''));
            }
            if (omitted) console.log('  ' + kind + ': ' + omitted + ' more');
          }
          if (details.headingOrderChanged) console.log('  Order of shared headings changed');
          if (details.frontmatter.changed) {
            console.log('  Frontmatter changed (' + details.frontmatter.packaged + ' → ' + details.frontmatter.installed + ')');
          }
          for (const { section, indices } of details.verification.items) {
            const steps = indices.items.map(({ index, change }) => index + ' ' + change).join(', ');
            console.log('  Verification steps in ' + section + ': ' + steps + (indices.omitted ? ' (+' + indices.omitted + ' more)' : ''));
          }
          if (details.verification.omitted) console.log('  Verification: ' + details.verification.omitted + ' more sections');
          if (details.unclassifiedChange) console.log('  Other formatting differs');
        }
      }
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
}

try {
  main(process.argv.slice(2));
} catch (error) {
  console.error('open-agent-skills: ' + (error instanceof Error ? error.message : String(error)));
  process.exitCode = 2;
}
