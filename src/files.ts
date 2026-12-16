import { lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { skillDiff } from './diff.ts';

type Output = { readonly path: string; readonly contents: string };
type Status = 'Missing' | 'Changed' | 'OK';
type Destination = { readonly absolute: string; readonly status: Status; readonly existing?: string };

function inspect(path: string) {
  return lstatSync(path, { throwIfNoEntry: false });
}

function workspaceRoot(root: string): string {
  const base = realpathSync(resolve(root));
  if (!inspect(base)?.isDirectory()) throw new Error('Workspace root must be a directory');
  return base;
}

function destination(base: string, output: Output, createParents: boolean): Destination {
  const atoms = output.path.split('/');
  const file = atoms.pop();
  // Paths are generated internally; refuse unusual path components defensively.
  if (!file || [file, ...atoms].some(atom => !/^[.\w-]+$/.test(atom) || atom === '.' || atom === '..')) {
    throw new Error('Invalid destination path');
  }
  let parent = base;
  for (const atom of atoms) {
    parent = join(parent, atom);
    let entry = inspect(parent);
    if (!entry && createParents) {
      try {
        mkdirSync(parent);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
      }
      entry = inspect(parent);
    }
    if (entry && !entry.isDirectory()) throw new Error('Refusing non-directory or symlink parent: ' + output.path);
  }
  const absolute = join(parent, file);
  const entry = inspect(absolute);
  if (!entry) return { absolute, status: 'Missing' };
  if (!entry.isFile() || entry.size > 128 * 1024) throw new Error('Refusing existing path: ' + output.path);
  const existing = readFileSync(absolute, 'utf8');
  // Git may check out text with CRLF on Windows. Compare textual content
  // without rewriting the user's line endings or overlooking other edits.
  const same = existing.replace(/\r\n/g, '\n') === output.contents.replace(/\r\n/g, '\n');
  return { absolute, status: same ? 'OK' : 'Changed', existing };
}

export function check(root: string, outputs: readonly Output[], includeDetails = false) {
  const base = workspaceRoot(root);
  return outputs.map(output => {
    const { status, existing } = destination(base, output, false);
    return { path: output.path, status, ...(includeDetails && status === 'Changed' && existing !== undefined
      ? { details: skillDiff(output.contents, existing) } : {}) };
  });
}

export function apply(root: string, outputs: readonly Output[]): readonly string[] {
  const base = workspaceRoot(root);
  function writableDestination(output: Output, createParents: boolean): Destination {
    const action = destination(base, output, createParents);
    if (action.status === 'Changed') throw new Error('Refusing to overwrite: ' + output.path);
    return action;
  }
  // Find ordinary conflicts before creating any files or directories.
  for (const output of outputs) writableDestination(output, false);
  return outputs.map(output => {
    const action = writableDestination(output, true);
    if (action.status === 'OK') return 'Unchanged ' + output.path;
    // Exclusive create also protects against an unexpected file created since preflight.
    writeFileSync(action.absolute, output.contents, { encoding: 'utf8', flag: 'wx' });
    return 'Wrote ' + output.path;
  });
}
