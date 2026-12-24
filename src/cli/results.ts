/** Runs a list, whatever its checks are written in, and plants mistakes in the code they check. */
import { readFileSync } from 'node:fs';
import { runCheck, type Value, type Verdict } from '../core/check.ts';
import { lint } from '../core/lint.ts';
import type { DeclaredCheck } from '../core/list.ts';
import { CannotMeasure, type Measurement, type Row } from '../core/measure.ts';
import { makeReport, type Reading, type Report } from '../core/say.ts';
import { runCommand } from './command.ts';
import { nameIn } from './files.ts';
import { readRepository } from './git.ts';
import { byRunner, type Opened, programFor, sourcesOf } from './load.ts';
import { plantPython, runPython } from './python.ts';
import { measureProgram, runProgram } from './thread.ts';
import { Unusable } from './unusable.ts';
import type { PlainResult } from './worker.ts';

/** One check and what came of it, without the function that ran it. */
export interface CheckResult extends Omit<DeclaredCheck, 'run' | 'inputs'> {
  group: string;
  verdict: Verdict;
  actual?: Value;
  difference?: number;
  error?: string;
  neverEnded?: true;
  ms: number;
}

/** Runs every check once, in the order of the list. */
export async function runList(opened: Opened): Promise<CheckResult[]> {
  const { declared, folder, groups } = opened;
  const found = new Map<unknown, PlainResult>();
  const flat = groups.flatMap((g) => g.checks);
  if (declared) {
    const { js, python, command } = byRunner(declared);
    const keep = (checks: readonly object[], results: PlainResult[]) =>
      checks.forEach((c, i) => void found.set(c, results[i] as PlainResult));
    if (js.length > 0) keep(js, await runProgram(await programFor(opened)));
    if (python.length > 0) keep(python, await runPython(python, folder));
    for (const c of command) {
      const check = { ...c, run: () => runCommand(c.run, c.expected, folder) };
      const { check: _, ...result } = await runCheck(check, () => performance.now());
      found.set(c, { id: c.id, ...result });
    }
  } else {
    (await runProgram(await programFor(opened))).forEach((r, i) => void found.set(flat[i], r));
  }
  const keys: unknown[] = declared ? declared.groups.flatMap((g) => g.checks) : flat;
  const groupOf = groups.flatMap((g) => g.checks.map(() => g.id));
  return flat.map((check, i) => {
    const { run: _, inputs: __, ...plain } = check;
    const result = found.get(keys[i]);
    if (!result)
      throw new Unusable(`${check.id} gave no result. Does the list change each time it is loaded?`);
    return { group: groupOf[i] as string, ...plain, ...result };
  });
}

export interface PlantOptions {
  max: number;
  seed: number;
  /** Called after each mistake. Python reports only at the end. */
  onRow?: (row: Row, done: number, of: number) => void;
}

/** Plants mistakes in the code of a list. */
export async function plantList(
  opened: Opened,
  options: PlantOptions,
): Promise<{
  measurement: Measurement;
  differing: string[];
  language: Report['language'];
  leftOut: string[];
}> {
  const { js, python, command } = opened.declared
    ? byRunner(opened.declared)
    : { js: undefined, python: [], command: [] };
  if (js?.length && python.length)
    throw new Unusable(
      'This list has both JavaScript and Python checks. Keep them in two lists, so that each share says what it is about.',
    );
  if (js?.length === 0 && python.length === 0)
    throw new Unusable(
      'Every check in this list starts a program. Mistakes can only be planted in JavaScript, TypeScript and Python code that the list calls directly.',
    );
  const leftOut = command.map((c) => c.id);
  const isPython = python.length > 0;
  const other = opened.code.find((f) => /\.py$/i.test(f) !== isPython);
  if (other)
    throw new Unusable(
      `"code" names ${nameIn(opened.folder, other)}, but the checks call ${isPython ? 'Python' : 'JavaScript'}.`,
    );
  if (opened.code.length === 0)
    throw new Unusable('Say which files to plant mistakes in with "code" or --code.');
  try {
    if (isPython) {
      const names = opened.code.map((f) => nameIn(opened.folder, f));
      return { ...(await plantPython(python, names, opened.folder, options)), language: 'python', leftOut };
    }
    const { measurement, baseline } = await measureProgram(
      await programFor(opened, { planting: true }),
      options,
    );
    const differing = baseline.checks.filter((c) => !c.counts).map((c) => c.id);
    return { measurement, differing, language: 'typescript', leftOut };
  } catch (e) {
    throw e instanceof CannotMeasure ? new Unusable(e.message) : e;
  }
}

/** Plants mistakes and gathers everything into one report. */
export async function reportOn(
  opened: Opened,
  options: PlantOptions & { read?: Reading },
): Promise<{ report: Report; measurement: Measurement; leftOut: string[] }> {
  const { measurement, differing, language, leftOut } = await plantList(opened, options);
  const groups = opened.groups.map((g) => ({
    ...g,
    checks: g.checks.filter((c) => !leftOut.includes(c.id)),
  }));
  const { findings } = lint(groups, { repository: readRepository(opened.folder) });
  const report = makeReport({
    groups,
    measurement,
    differing,
    language,
    seed: options.seed,
    sources: sourcesOf(opened, (f) => readFileSync(f, 'utf8')),
    findings,
    read: options.read,
  });
  return { report, measurement, leftOut };
}
