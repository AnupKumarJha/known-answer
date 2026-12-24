/**
 * A list of known answers, ready to run. JavaScript and TypeScript lists become one bundled program; this file turns
 * that program back into checks. It runs both in the command line and in the thread where mistakes are planted.
 */
import { createRequire } from 'node:module';
import { join } from 'node:path';
import type { Check, Group, Value } from '../core/check.ts';
import { answerFor, type DeclaredCheck, type JsCall, pick } from '../core/list.ts';
import type { Bench } from '../core/measure.ts';
import type { Site } from '../core/mistakes.ts';
import { gridChecks } from '../core/next.ts';
import type { Switch } from '../core/switch.ts';
import { compile } from './bundle.ts';

/** Places in a table to be tried by `next`. `answers` holds what the unbroken code says there. */
export interface GridJob {
  run: JsCall;
  points: Record<string, Value>[];
  step: number;
  answers: Value[];
}

/** Everything a thread needs to run the list. Plain data. */
export interface Program {
  body: string;
  sites: Site[];
  /** Folder of the list: installed packages are looked up from here. */
  folder: string;
  /** Checks written as JSON, in the order of the list. Missing when the program exports its own groups. */
  declared?: (Omit<DeclaredCheck, 'run'> & { run: JsCall })[];
  grid?: GridJob;
}

/** What the generated entry module exports. */
interface Exports {
  groups?: Group[];
  functions?: Record<string, unknown>;
}

/** Ids of grid checks, told apart from the list's own. */
export const GRID = 'grid:';

const nameOf = (call: JsCall) => call.js.slice(call.js.lastIndexOf('#') + 1);
const fileOf = (call: JsCall) => call.js.slice(0, call.js.lastIndexOf('#'));

/** Source of a module that brings together the functions that calls name. */
export function entryFor(calls: readonly JsCall[]): string {
  const wanted = [...new Set(calls.map((c) => c.js))];
  const imports = wanted.map((js, i) => {
    const call = { js };
    const file = fileOf(call);
    return `import { ${nameOf(call)} as f${i} } from ${JSON.stringify(/^[./]/.test(file) ? file : `./${file}`)};`;
  });
  return `${imports.join('\n')}\nexport const functions = {${wanted.map((js, i) => `${JSON.stringify(js)}: f${i}`)}};\n`;
}

function caller(functions: Record<string, unknown> | undefined, call: JsCall) {
  const f = functions?.[call.js];
  if (typeof f !== 'function') throw new Error(`${fileOf(call)} has no function named ${nameOf(call)}.`);
  return async (args: readonly unknown[]) => pick(await f(...args), call.pick);
}

/** The program as a bench: a fresh copy of the code, with its checks, for every switch. */
export function benchOf(program: Program): Bench {
  const make = compile<Exports>(program.body, join(program.folder, 'known-answers.bundle.js'));
  const require = createRequire(join(program.folder, 'known-answers.js'));
  const { declared, grid } = program;
  const load = (ka: Switch): Check[] => {
    const loaded = make(ka, require);
    const own = declared
      ? declared.map(({ run, ...check }) => ({
          ...check,
          seconds: run.seconds,
          // A copy, because the code may sort or fill the list it is given.
          run: () => {
            // Outside `answerFor`: a misspelt name must not pass for code that declines to answer.
            const ask = caller(loaded.functions, run);
            return answerFor(check.expected, () => ask(structuredClone(run.args ?? [])));
          },
        }))
      : groupsOf(loaded).flatMap((g) => g.checks);
    if (!grid) return own;
    const run = (inputs: Record<string, Value>) => caller(loaded.functions, grid.run)(Object.values(inputs));
    const tried = gridChecks(grid.points, grid.step, grid.answers, run);
    return [...own, ...tried.map((c) => ({ ...c, id: GRID + c.id }))];
  };
  return { sites: program.sites, load };
}

/** The groups a TypeScript list exports. */
export function groupsOf(loaded: Exports): Group[] {
  const { groups } = loaded;
  if (!Array.isArray(groups) || !groups.every((g) => Array.isArray(g?.checks)))
    throw new Error('The list must export "groups", an array of groups that each have "checks".');
  return groups;
}

/** What the unbroken code answers at each point of a grid. */
export async function answersAt(
  program: Program,
  ka: Switch,
  onPoint?: (name: string) => void,
): Promise<Value[]> {
  const { grid } = program;
  if (!grid) return [];
  const make = compile<Exports>(program.body);
  const run = caller(make(ka, createRequire(join(program.folder, 'known-answers.js'))).functions, grid.run);
  const out: Value[] = [];
  for (const point of grid.points) {
    onPoint?.(
      Object.entries(point)
        .map(([name, value]) => `${name} ${value}`)
        .join(', '),
    );
    try {
      const answer = await run(Object.values(point));
      out.push(answer === null || answer === undefined ? Number.NaN : (answer as Value));
    } catch {
      out.push(Number.NaN);
    }
  }
  return out;
}
