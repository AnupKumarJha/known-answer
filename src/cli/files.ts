/** Finds the list and the files that get mistakes planted in them. */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { Unusable } from './unusable.ts';

export const DEFAULT_LISTS = ['known-answers.json', 'src/proof/checks.ts'];
export const DEFAULT_CODE = ['src/core/**/*.ts'];

const slashes = (path: string) => path.replaceAll('\\', '/');

/** The list named on the command line, or the first of the usual ones that exists. */
export function findList(named: string | undefined, cwd: string): string {
  if (named) {
    const path = resolve(cwd, named);
    if (!existsSync(path)) throw new Unusable(`There is no file ${named} here.`);
    if (statSync(path).isDirectory())
      throw new Unusable(
        `${named} is a folder. Name the list inside it, for example ${slashes(join(named, 'known-answers.json'))}.`,
      );
    return path;
  }
  const found = DEFAULT_LISTS.map((f) => resolve(cwd, f)).find((f) => existsSync(f));
  if (!found)
    throw new Unusable(
      `There is no list here (looked for ${DEFAULT_LISTS.join(' and ')}). Run "known-answer init" to get one that works, or name yours: known-answer run path/to/list.json`,
    );
  return found;
}

/** Reads a JSON file that a person may have saved from any editor. */
export function readJson(path: string, name: string): unknown {
  let text: string;
  try {
    text = readFileSync(path, 'utf8').replace(/^\uFEFF/, '');
  } catch {
    throw new Unusable(`${name} could not be read.`);
  }
  try {
    return JSON.parse(text);
  } catch (e) {
    throw new Unusable(`${name} is not valid JSON: ${(e as Error).message}`);
  }
}

/** `**` stands for any number of folders, `*` for any part of a name. */
function asPattern(glob: string): RegExp {
  const pattern = slashes(glob)
    .split(/(\*\*\/|\*\*|\*)/)
    .map((part) =>
      part === '**/'
        ? '(?:[^/]+/)*'
        : part === '**'
          ? '.*'
          : part === '*'
            ? '[^/]*'
            : part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'),
    )
    .join('');
  return new RegExp(`^${pattern}$`);
}

function walk(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((e) => {
    if (e.name === 'node_modules' || e.name.startsWith('.')) return [];
    const path = join(folder, e.name);
    return e.isDirectory() ? walk(path) : [path];
  });
}

/** Files that hold tests or only types have nothing to plant a mistake in that a published value could notice. */
const NOT_CODE = /\.d\.[cm]?ts$|\.(test|spec)\.[cm]?[jt]sx?$/;

function matching(pattern: string, folder: string): string[] {
  const parts = slashes(pattern).split('/');
  const fixed = parts.findIndex((p) => p.includes('*'));
  const start = resolve(folder, ...parts.slice(0, fixed));
  const rest = asPattern(parts.slice(fixed).join('/'));
  if (!existsSync(start)) return [];
  return walk(start).filter((f) => rest.test(slashes(relative(start, f))) && !NOT_CODE.test(f));
}

/** The files a list of names and patterns stands for, as absolute paths in the order of their names. */
export function findCode(patterns: readonly string[], folder: string): string[] {
  const found = new Set<string>();
  for (const pattern of patterns) {
    const path = resolve(folder, pattern);
    const files = pattern.includes('*') ? matching(pattern, folder) : [path];
    if (files.length === 0)
      throw new Unusable(
        `No file matches ${pattern}. Say where the code is, for example --code "src/**/*.ts".`,
      );
    if (!existsSync(files[0] as string))
      throw new Unusable(`There is no file ${pattern}. Names in "code" are relative to the list.`);
    if (statSync(files[0] as string).isDirectory())
      throw new Unusable(
        `${pattern} is a folder. Name the files in it, for example "${pattern.replace(/\/$/, '')}/*.ts".`,
      );
    for (const f of files) found.add(f);
  }
  return [...found].sort();
}

/** A path as reports show it: relative, with forward slashes on every system. */
export const nameIn = (folder: string, path: string): string => slashes(relative(folder, path));
