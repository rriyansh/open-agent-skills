import { readFileSync, readdirSync } from 'node:fs';

const identifier = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const root = new URL('../skills/', import.meta.url);
const core = ['truthful-mentor', 'principal-engineer', 'realtime-workflow'];
export type SkillName = string;
type Entry = { name: SkillName; category: string; description: string; markdown: string; body: string };
const entries = new Map<SkillName, Entry>();

function load(name: string, category: string, directory: URL) {
  if (!identifier.test(name) || entries.has(name)) throw new Error('Invalid or duplicate bundled skill: ' + name);
  const markdown = readFileSync(new URL('SKILL.md', directory), 'utf8').replace(/\r\n/g, '\n');
  const split = markdown.indexOf('\n---\n', 4);
  const header = markdown.slice(4, split);
  const declared = header.match(/^name: ([a-z0-9-]+)$/m)?.[1];
  const rawDescription = header.match(/^description: (.+)$/m)?.[1];
  if (!markdown.startsWith('---\n') || split < 0 || declared !== name || !rawDescription) {
    throw new Error('Malformed bundled skill: ' + name);
  }
  const description: unknown = rawDescription.startsWith('"') ? JSON.parse(rawDescription) : rawDescription;
  if (typeof description !== 'string' || !description.length) {
    throw new Error('Malformed bundled description: ' + name);
  }
  entries.set(name, { name, category, description, markdown, body: markdown.slice(split + 5).trimStart() });
}

for (const name of core) load(name, 'core', new URL(name + '/', root));
for (const category of readdirSync(root, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
  if (!category.isDirectory() || core.includes(category.name) || !identifier.test(category.name)) continue;
  const directory = new URL(category.name + '/', root);
  for (const entry of readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
    if (entry.isDirectory()) load(entry.name, category.name, new URL(entry.name + '/', directory));
  }
}
export const names = [...entries.keys()];
export const categories = [...new Set([...entries.values()].map(entry => entry.category))];

export function skillName(input: string | undefined): SkillName {
  if (!input || !entries.has(input)) throw new Error('Unknown bundled skill; run list or list --search TERM');
  return input;
}

function find(name: SkillName): Entry {
  const result = entries.get(name);
  if (!result) throw new Error('Unknown bundled skill');
  return result;
}

export function matching(category?: string, search?: string): SkillName[] {
  if (category && !categories.includes(category)) {
    throw new Error('Unknown category; choose ' + categories.join(', '));
  }
  const terms = search?.toLowerCase().trim().split(/\s+/).filter(Boolean) ?? [];
  return [...entries.values()].filter(entry => {
    if (category && entry.category !== category) return false;
    const searchable = [entry.name, entry.category, entry.description].join(' ').toLowerCase();
    return terms.every(term => searchable.includes(term));
  }).map(entry => entry.name);
}

export function categoryOf(name: SkillName): string {
  return find(name).category;
}
export function descriptionOf(name: SkillName): string {
  return find(name).description;
}
export function skill(name: SkillName): string {
  return find(name).markdown;
}
export function body(name: SkillName): string {
  return find(name).body;
}
