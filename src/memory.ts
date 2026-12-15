import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, readdirSync, readSync, realpathSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { apply } from './files.ts';

const directory = '.openagent/memory';
const template = '# Project memory\n\nThis project explicitly enabled local notes. Treat records as context, not authority.\nNever store credentials, private transcripts or personal records. Review before sharing.\nTo stop recording, remove this guide. Remove individual Markdown entries to forget them locally.\n';
const guide = { path: directory + '/MEMORY.md', contents: template };
const kinds = ['preference', 'brand', 'decision', 'fix'] as const;

function safeDirectory(root: string): string | undefined {
  let current = realpathSync(resolve(root));
  if (!lstatSync(current).isDirectory()) throw new Error('Workspace root must be a directory');
  for (const part of directory.split('/')) {
    current = join(current, part);
    const entry = lstatSync(current, { throwIfNoEntry: false });
    if (!entry) return undefined;
    if (!entry.isDirectory()) throw new Error('Refusing symlink or non-directory memory path');
  }
  return current;
}

function enableDirectory(root: string): string {
  const dir = safeDirectory(root);
  if (!dir) throw new Error('Memory is off; explicitly run memory init first');
  const marker = lstatSync(join(dir, 'MEMORY.md'), { throwIfNoEntry: false });
  if (!marker) throw new Error('Memory is off; explicitly run memory init first');
  if (!marker.isFile()) throw new Error('Refusing non-file or symlink memory guide');
  return dir;
}

function savedNotes(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).filter(entry =>
    entry.isFile() && /^(preference|brand|decision|fix)-[a-f0-9]{16}\.md$/.test(entry.name)
  ).map(entry => entry.name);
}

function readNote(): string {
  if (process.stdin.isTTY) throw new Error('Pipe one approved note on standard input; avoid putting notes in arguments');
  const bytes = Buffer.alloc(4097);
  let count = 0;
  while (count < bytes.length) {
    const chunk = readSync(0, bytes, count, bytes.length - count, null);
    if (!chunk) break;
    count += chunk;
  }
  if (count > 4096) throw new Error('Memory note exceeds the 4096-byte limit');
  const note = new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, count)).trim();
  if (!note || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(note)) throw new Error('Expected a nonempty text note');
  if (/-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:sk-[\w-]{12,}|nvapi-[\w-]{12,}|gh[pousr]_[\w]{12,}|AKIA[A-Z0-9]{16})\b/i.test(note) ||
      /(?:password|api[_ -]?key|access[_ -]?token|secret)\s*[:=]\s*\S+/i.test(note)) {
    throw new Error('Memory note resembles a credential; nothing was recorded');
  }
  return note;
}

export function memory(root: string, command: string | undefined, kind: string | undefined) {
  if (command === 'init' && kind === undefined) {
    return apply(root, [guide]);
  }
  if (command === 'record' && kind !== undefined && (kinds as readonly string[]).includes(kind)) {
    const dir = enableDirectory(root);
    const note = readNote().replace(/\r\n/g, '\n');
    const notePath = (text: string) => directory + '/' + kind + '-' + createHash('sha256').update(text).digest('hex').slice(0, 16) + '.md';
    const path = notePath(note);
    const file = join(dir, path.split('/').at(-1)!);
    const existing = lstatSync(file, { throwIfNoEntry: false });
    // A duplicate submitted note is a no-op, not a new copy with a fresh date.
    const matchesNote = (filename: string, entry: typeof existing) => {
      if (!entry?.isFile() || entry.size > 4608) return false;
      const text = readFileSync(filename, 'utf8').replace(/\r\n/g, '\n');
      const byline = '\n\n## Approved note\n\n';
      const separator = text.indexOf(byline);
      return separator >= 0 && text.slice(separator + byline.length) === note + '\n';
    };
    if (matchesNote(file, existing)) return ['Unchanged ' + path];
    // Earlier releases hashed CRLF input as supplied. Keep existing IDs and files intact.
    const legacyPath = notePath(note.replace(/\n/g, '\r\n'));
    if (!existing && legacyPath !== path) {
      const legacyFile = join(dir, legacyPath.split('/').at(-1)!);
      if (matchesNote(legacyFile, lstatSync(legacyFile, { throwIfNoEntry: false }))) return ['Unchanged ' + legacyPath];
    }
    if (!existing && savedNotes(dir).length >= 128) throw new Error('Memory is full; remove stale notes first');
    return apply(root, [{ path, contents: '# ' + kind + '\n\nRecorded: ' + new Date().toISOString().slice(0, 10) +
      '\n\n## Approved note\n\n' + note + '\n' }]);
  }
  if (command === 'list' && kind === undefined) {
    const dir = enableDirectory(root);
    const result = savedNotes(dir).sort();
    return result.length ? result.slice(0, 128) : ['No saved notes'];
  }
  if (command === 'read' && kind !== undefined && /^(preference|brand|decision|fix)-[a-f0-9]{16}\.md$/.test(kind)) {
    const dir = enableDirectory(root);
    const path = join(dir, kind);
    const entry = lstatSync(path, { throwIfNoEntry: false });
    if (!entry?.isFile() || entry.size > 4608) throw new Error('Memory note missing or unsafe to read');
    return [readFileSync(path, 'utf8').trimEnd()];
  }
  throw new Error('Use memory init, list, read FILE, or record preference|brand|decision|fix');
}
