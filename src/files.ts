import { lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

type Output = { readonly path: string; readonly contents: string };
type Action = { readonly absolute: string; readonly unchanged: boolean };

function inspect(path: string) {
  return lstatSync(path, { throwIfNoEntry: false });
}

export function apply(root: string, outputs: readonly Output[]): readonly string[] {
  const base = realpathSync(resolve(root));
  if (!inspect(base)?.isDirectory()) throw new Error('Workspace root must be a directory');

  function destination(output: Output, createParents: boolean): Action {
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
    if (!entry) return { absolute, unchanged: false };
    if (!entry.isFile() || entry.size > 128 * 1024) throw new Error('Refusing existing path: ' + output.path);
    const existing = readFileSync(absolute, 'utf8');
    if (existing !== output.contents) throw new Error('Refusing to overwrite: ' + output.path);
    return { absolute, unchanged: true };
  }

  // Find ordinary conflicts before creating any files or directories.
  for (const output of outputs) destination(output, false);
  return outputs.map(output => {
    const action = destination(output, true);
    if (action.unchanged) return 'Unchanged ' + output.path;
    // Exclusive create also protects against an unexpected file created since preflight.
    writeFileSync(action.absolute, output.contents, { encoding: 'utf8', flag: 'wx' });
    return 'Wrote ' + output.path;
  });
}
