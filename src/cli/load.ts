/** Opens a list, whichever kind it is, and prepares its checks to be run. */
import { dirname } from 'node:path';
import type { Group, Value } from '../core/check.ts';
import {
  type CommandCall,
  type DeclaredCheck,
  type DeclaredList,
  type Grid,
  type JsCall,
  readList,
} from '../core/list.ts';
import { gridPoints } from '../core/next.ts';
import { Switch } from '../core/switch.ts';
import { buildSwitched, compile } from './bundle.ts';
import { DEFAULT_CODE, findCode, nameIn, readJson } from './files.ts';
import { entryFor, groupsOf, type Program } from './program.ts';
import type { PythonCheck } from './python.ts';
import { Unusable } from './unusable.ts';

/** Points tried by `next` at most: beyond this it takes minutes and the advice does not improve. */
const MOST_POINTS = 5000;

/** A list on disk. */
export interface Opened {
  path: string;
  name: string;
  folder: string;
  /** Present for a JSON list, missing for a module that exports `groups`. */
  declared?: DeclaredList;
  /** Absolute paths of the files that get mistakes planted in them. */
  code: string[];
  /** The checks for the linter and the reports. Do not call their `run`. */
  groups: Group[];
  /** For a module: files it is made of, besides the code. */
  evidence: string[];
}

const notHere = () => {
  throw new Error('This copy of the check is only for reading.');
};

/** Opens the list at `path`. `code` overrides the files it names. */
export async function open(path: string, name: string, code?: readonly string[]): Promise<Opened> {
  const folder = dirname(path);
  if (/\.json$/i.test(path)) {
    const read = readList(readJson(path, name));
    if (!read.ok)
      throw new Unusable(
        `${name} cannot be used yet. ${read.problems.length === 1 ? 'One thing' : `${read.problems.length} things`} to repair:\n${read.problems.map((p) => `  ${p}`).join('\n')}`,
      );
    const { list } = read;
    if (list.groups.every((g) => g.checks.length === 0)) throw new Unusable(`${name} has no checks yet.`);
    const files = findCode(code ?? list.code, code ? process.cwd() : folder);
    const groups = list.groups.map((g) => ({ ...g, checks: g.checks.map((c) => ({ ...c, run: notHere })) }));
    return { path, name, folder, declared: list, code: files, groups, evidence: [path] };
  }
  const found = findCode(code ?? DEFAULT_CODE, process.cwd());
  const { body, inputs } = await buildSwitched({ entry: moduleEntry(path), folder }).catch(unreadable(name));
  let groups: Group[];
  try {
    const { createRequire } = await import('node:module');
    groups = groupsOf(compile<{ groups?: Group[] }>(body, path)(new Switch(0), createRequire(path)));
  } catch (e) {
    throw new Unusable(`${name} could not be loaded: ${(e as Error).message}`);
  }
  const evidence = [path, ...inputs.filter((f) => f !== path && !found.includes(f))];
  return { path, name, folder, code: found, groups, evidence };
}

const moduleEntry = (path: string) => `export { groups } from ${JSON.stringify(path)};\n`;
const unreadable = (name: string) => (e: Error) => {
  throw new Unusable(`${name} or the code it uses could not be read:\n${e.message}`);
};

export type CommandCheck = Omit<DeclaredCheck, 'run'> & { run: CommandCall };
type JsCheck = Omit<DeclaredCheck, 'run'> & { run: JsCall };

/** The checks of a JSON list, by what runs them. */
export function byRunner(list: DeclaredList): {
  js: JsCheck[];
  python: PythonCheck[];
  command: CommandCheck[];
} {
  const all = list.groups.flatMap((g) => g.checks);
  return {
    js: all.filter((c): c is JsCheck => 'js' in c.run),
    python: all.filter((c): c is PythonCheck => 'python' in c.run),
    command: all.filter((c): c is CommandCheck => 'command' in c.run),
  };
}

export interface ProgramOptions {
  /** Rewrite the code so that mistakes can be planted. */
  planting?: boolean;
  grid?: { grid: Grid & { run: JsCall }; folder: string };
}

/** Bundles the JavaScript side of a list. */
export async function programFor(opened: Opened, options: ProgramOptions = {}): Promise<Program> {
  const { declared, folder, path, name } = opened;
  const js = declared ? byRunner(declared).js : undefined;
  const { grid } = options;
  const calls = [...(js ?? []).map((c) => c.run), ...(grid ? [grid.grid.run] : [])];
  if (grid && grid.folder !== folder)
    throw new Unusable(
      'Keep the grid file in the same folder as the list, so that both name files the same way.',
    );
  const entry = (declared ? '' : moduleEntry(path)) + (calls.length > 0 || declared ? entryFor(calls) : '');
  const { body, sites } = await buildSwitched({
    entry,
    folder,
    targets: options.planting ? opened.code : [],
    root: declared ? folder : process.cwd(),
  }).catch(unreadable(name));
  const program: Program = { body, sites, folder, declared: js };
  if (grid) {
    const points = pointsOf(grid.grid);
    program.grid = { run: grid.grid.run, points, step: grid.grid.step, answers: [] };
  }
  return program;
}

/** The points of a grid, refusing one that is too fine to be a printed table. */
export function pointsOf(grid: Grid): Record<string, Value>[] {
  const size = Object.values(grid.inputs).reduce((n, axis) => n * axis.length, 1);
  if (size > MOST_POINTS)
    throw new Unusable(
      `The grid has ${size.toLocaleString('en-GB')} points; ${MOST_POINTS.toLocaleString('en-GB')} is the most. Leave out rows or columns: the best places are usually at the edges and in the middle.`,
    );
  return gridPoints(grid.inputs);
}

/** File name, as reports give it, to its text. */
export function sourcesOf(opened: Opened, read: (path: string) => string): Record<string, string> {
  const from = opened.declared ? opened.folder : process.cwd();
  return Object.fromEntries(opened.code.map((f) => [nameIn(from, f), read(f)]));
}
