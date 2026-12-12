import { readFileSync } from 'node:fs';

export const names = ['truthful-mentor', 'principal-engineer', 'realtime-workflow'] as const;
export type SkillName = typeof names[number];

export function skillName(input: string | undefined): SkillName {
  if (!input || !(names as readonly string[]).includes(input)) {
    throw new Error('Choose a bundled skill: ' + names.join(', '));
  }
  return input as SkillName;
}

export function skill(name: SkillName): string {
  return readFileSync(new URL('../skills/' + name + '/SKILL.md', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
}

export function body(name: SkillName): string {
  const contents = skill(name);
  const split = contents.indexOf('\n---\n', 4);
  if (!contents.startsWith('---\n') || split === -1) throw new Error('Malformed bundled skill: ' + name);
  return contents.slice(split + 5).trimStart();
}
