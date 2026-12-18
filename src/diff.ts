const detailLimit = 50;
type Change = 'added' | 'removed' | 'changed';
type Delta = { name: string; change: Change; installedLine?: number };
type Section = { key: string; label: string; heading: string; line: number; lines: string[]; verification: boolean };
type Frontmatter = { state: 'present' | 'missing' | 'malformed'; fields: Map<string, string>; raw: string };

function frontmatter(lines: string[]): [Frontmatter, string[]] {
  const fields = new Map<string, string>();
  if (lines[0] !== '---') return [{ state: 'missing', fields, raw: '' }, lines];
  const close = lines.findIndex((line, i) => i > 0 && /^(---|\.\.\.)[ \t]*$/.test(line));
  if (close < 0) return [{ state: 'malformed', fields, raw: lines.join('\n') }, lines];
  const header = lines.slice(1, close);
  let valid = true;
  let key: string | undefined;
  for (const line of header) {
    if (!line.trim() || /^ *#/.test(line)) continue;
    const match = /^([A-Za-z_][\w.-]*):([ \t].*|$)$/.exec(line);
    if (match?.[1] !== undefined && !fields.has(match[1])) {
      key = match[1];
      fields.set(key, match[2]?.trim() ?? '');
    } else if (key && /^[ \t]/.test(line)) {
      fields.set(key, fields.get(key) + '\n' + line);
    } else {
      valid = false;
    }
  }
  return [{ state: valid ? 'present' : 'malformed', fields: valid ? fields : new Map(),
    raw: header.join('\n') }, lines.slice(close + 1)];
}

type Fence = { marker: string; size: number };
function fenceLine(line: string): Fence | undefined {
  const marker = /^ {0,3}(\x60{3,}|~{3,})([^\n]*)$/.exec(line);
  if (!marker?.[1] || (marker[1][0] === '\x60' && marker[2]?.includes('\x60'))) return undefined;
  return { marker: marker[1][0]!, size: marker[1].length };
}
function closesFence(line: string, fence: Fence): boolean {
  const close = /^ {0,3}(\x60{3,}|~{3,})[ \t]*$/.exec(line)?.[1];
  return close?.[0] === fence.marker && close.length >= fence.size;
}

function document(markdown: string) {
  const source = markdown.replace(/\r\n/g, '\n').split('\n');
  const [metadata, lines] = frontmatter(source);
  const lineOffset = source.length - lines.length + 1;
  const sections = new Map<string, Section>();
  let section: Section = { key: '', label: 'Preamble', heading: '', line: lineOffset, lines: [], verification: false };
  sections.set('', section);
  const stack: { level: number; key: string; label: string; verification: boolean }[] = [];
  const counts = new Map<string, number>();
  let fence: Fence | undefined;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    if (fence) {
      section.lines.push(line);
      if (closesFence(line, fence)) fence = undefined;
      continue;
    }
    fence = fenceLine(line);
    if (fence) {
      section.lines.push(line);
      continue;
    }
    const atx = /^ {0,3}(#{1,6})(?:[ \t]+(.*)|$)/.exec(line);
    const next = lines[i + 1] ?? '';
    const underline = /^ {0,3}(=+|-+)[ \t]*$/.exec(next)?.[1];
    const setext = !atx && underline && /^ {0,3}[\p{L}\p{N}]/u.test(line) ? underline : undefined;
    if (!atx && !setext) {
      section.lines.push(line);
      continue;
    }
    const level = atx ? atx[1]!.length : setext![0] === '=' ? 1 : 2;
    const title = (atx ? (atx[2] ?? '').replace(/(?:^|[ \t]+)#+[ \t]*$/, '') : line).trim();
    const sourceLine = i + lineOffset;
    const heading = setext ? line + '\n' + lines[++i]! : line;
    while (stack.length && stack.at(-1)!.level >= level) stack.pop();
    const parent = stack.at(-1);
    const identity = (parent?.key ?? '') + '/' + level + ':' + title.length + ':' + title;
    const count = (counts.get(identity) ?? 0) + 1;
    counts.set(identity, count);
    const key = identity + ':' + count;
    const label = (parent ? parent.label + ' / ' : '') + (title || '(untitled)') + (count > 1 ? ' (#' + count + ')' : '');
    const verification = Boolean(parent?.verification) || /^(?:verify\b|verification\b|validation\b|how to (?:verify|test)\b)/i.test(title);
    stack.push({ level, key, label, verification });
    section = { key, label, verification, heading, line: sourceLine, lines: [] };
    sections.set(key, section);
  }
  return { metadata, sections };
}

function verificationSteps(lines: string[]): string[] {
  const steps: string[] = [];
  let step: string[] = [];
  let fence: Fence | undefined;
  for (const line of lines) {
    const opening = fence ? undefined : fenceLine(line);
    if (!fence && !opening && (/^ {0,3}(?:[-+*]|\d{1,9}[.)])[ \t]+/.test(line) || !line.trim())) {
      if (step.length) steps.push(step.join('\n'));
      step = [];
      if (!line.trim()) continue;
    }
    step.push(line);
    if (fence && closesFence(line, fence)) fence = undefined;
    else if (opening) fence = opening;
  }
  if (step.length) steps.push(step.join('\n'));
  return steps;
}

function compareMap<T>(before: Map<string, T>, after: Map<string, T>, names: (item: T, key: string) => string,
  same: (a: T, b: T) => boolean, localName: string, line?: (value: T) => number): Delta[] {
  const result: Delta[] = [];
  for (const [key, original] of before) {
    const local = after.get(key);
    if (local === undefined || !same(original, local)) {
      result.push({ name: names(original, key).slice(0, 180), change: local === undefined ? 'removed' : 'changed' });
    }
  }
  let added = 0;
  for (const [key, value] of after) {
    if (!before.has(key)) result.push({ name: localName + ' ' + ++added, change: 'added',
      ...(line ? { installedLine: line(value) } : {}) });
  }
  return result;
}

function limited<T>(items: T[]) {
  return { items: items.slice(0, detailLimit), omitted: Math.max(0, items.length - detailLimit) };
}

export function skillDiff(packaged: string, installed: string) {
  const before = document(packaged);
  const after = document(installed);
  const sections = compareMap(before.sections, after.sections, section => section.label,
    (a, b) => a.lines.join('\n').trim() === b.lines.join('\n').trim(), 'Local section', section => section.line);
  const beforeHeadings = new Map([...before.sections].filter(([key]) => key));
  const afterHeadings = new Map([...after.sections].filter(([key]) => key));
  const headings = compareMap(beforeHeadings, afterHeadings, section => section.label,
    (a, b) => a.heading === b.heading, 'Local heading', section => section.line);
  const sharedOrder = (a: Map<string, Section>, b: Map<string, Section>) =>
    JSON.stringify([...a.keys()].filter(key => b.has(key)));
  const headingOrderChanged = sharedOrder(beforeHeadings, afterHeadings) !== sharedOrder(afterHeadings, beforeHeadings);
  const beforeSteps = new Map([...before.sections].filter(([, section]) => section.verification)
    .map(([key, section]) => [key, { section, steps: verificationSteps(section.lines) }]));
  const afterSteps = new Map([...after.sections].filter(([, section]) => section.verification)
    .map(([key, section]) => [key, { section, steps: verificationSteps(section.lines) }]));
  const verification: { section: string; indices: { items: { index: number; change: Change }[]; omitted: number } }[] = [];
  let addedVerification = 0;
  for (const key of new Set([...beforeSteps.keys(), ...afterSteps.keys()])) {
    const old = beforeSteps.get(key);
    const next = afterSteps.get(key);
    const changes: { index: number; change: Change }[] = [];
    const previous = old?.steps ?? [];
    const current = next?.steps ?? [];
    let start = 0;
    let oldEnd = previous.length;
    let newEnd = current.length;
    while (start < oldEnd && start < newEnd && previous[start] === current[start]) start++;
    while (oldEnd > start && newEnd > start && previous[oldEnd - 1] === current[newEnd - 1]) {
      oldEnd--;
      newEnd--;
    }
    for (let i = start; i < Math.max(oldEnd, newEnd); i++) {
      const a = i < oldEnd ? previous[i] : undefined;
      const b = i < newEnd ? current[i] : undefined;
      if (a !== b) changes.push({ index: i + 1, change: a === undefined ? 'added' : b === undefined ? 'removed' : 'changed' });
    }
    if (changes.length) verification.push({ section: old ? old.section.label.slice(0, 180) : 'Local verification ' + ++addedVerification,
      indices: limited(changes) });
  }
  const fields = compareMap(before.metadata.fields, after.metadata.fields, (_, key) => key, (a, b) => a === b, 'Local field');
  const metadataChanged = before.metadata.state !== after.metadata.state || before.metadata.raw !== after.metadata.raw;
  return {
    sections: limited(sections),
    headings: limited(headings),
    headingOrderChanged,
    frontmatter: { packaged: before.metadata.state, installed: after.metadata.state, changed: metadataChanged, fields: limited(fields) },
    verification: limited(verification),
    unclassifiedChange: !sections.length && !headings.length && !headingOrderChanged && !metadataChanged && !verification.length,
  };
}
