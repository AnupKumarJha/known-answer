/** `known-answer next`: which cell of a printed table to look up, worked out before anybody has looked it up. */
import { basename, dirname, resolve } from 'node:path';
import type { Value } from '../core/check.ts';
import { type Grid, type JsCall, type PythonCall, readGrid } from '../core/list.ts';
import type { Row } from '../core/measure.ts';
import { asPrinted, type Lookup, next } from '../core/next.ts';
import { shown } from '../core/say.ts';
import { readJson } from './files.ts';
import { byRunner, type Opened, pointsOf, programFor } from './load.ts';
import { GRID } from './program.ts';
import { type PythonCheck, plantPython, runPython } from './python.ts';
import type { PlantOptions } from './results.ts';
import { gridAnswers, measureProgram } from './thread.ts';
import { Unusable } from './unusable.ts';

export interface Advice {
  /** Mistakes the list notices as it stands. */
  before: number;
  planted: number;
  lookups: (Lookup & { codeSays?: string })[];
  /** Mistakes that no cell of the grid would notice. */
  outOfReach: { file: string; line: number }[];
  complete: boolean;
}

const EXAMPLE =
  '"grid": {"run": {"js": "wind.js#windChill"}, "inputs": {"tempF": [40, 35], "windMph": [5, 10]}, "step": 1}';

function findGrid(opened: Opened, file: string | undefined): Grid {
  if (!file) {
    if (opened.declared?.grid) return opened.declared.grid;
    throw new Unusable(
      `To suggest a cell, "next" must know the table's rows and columns. Add them to ${opened.name}, for example\n  ${EXAMPLE}\nor name a file that holds the same with --grid.`,
    );
  }
  const path = resolve(file);
  if (dirname(path) !== resolve(opened.folder))
    throw new Unusable(
      `Keep ${basename(path)} in the same folder as the list, so that both name files the same way.`,
    );
  const json = readJson(path, file);
  const read = readGrid((json as { grid?: unknown } | null)?.grid ?? json);
  if (!read.ok)
    throw new Unusable(`${file} cannot be used yet:\n${read.problems.map((p) => `  ${p}`).join('\n')}`);
  return read.grid;
}

type Tried = { rows: Row[]; answers: Value[] };

async function tryJs(opened: Opened, grid: Grid & { run: JsCall }, options: PlantOptions): Promise<Tried> {
  const program = await programFor(opened, { planting: true, grid: { grid, folder: opened.folder } });
  const answers = await gridAnswers(program);
  if (program.grid) program.grid.answers = answers;
  return { rows: (await measureProgram(program, options)).measurement.rows, answers };
}

async function tryPython(
  opened: Opened,
  grid: Grid & { run: PythonCall },
  points: Record<string, Value>[],
  options: PlantOptions,
): Promise<Tried> {
  const { folder, declared, code } = opened;
  const point = (inputs: Record<string, Value>, i: number, expected: Value): PythonCheck => ({
    id: GRID + i,
    claim: `point ${i}`,
    source: { title: 'the code itself', where: `point ${i}`, url: '' },
    expected,
    ...(typeof expected === 'number'
      ? { tolerance: grid.step / 2, toleranceReason: 'half of what the source prints' }
      : {}),
    run: { ...grid.run, args: Object.values(inputs) },
  });
  // Any number will do as the expected one: only the answer is wanted here.
  const first = await runPython(
    points.map((p, i) => point(p, i, 0)),
    folder,
  );
  const answers = first.map((r) => r.actual ?? Number.NaN);
  const cells = points.map((p, i) => point(p, i, asPrinted(answers[i] as Value, grid.step)));
  const own = declared ? byRunner(declared).python : [];
  const { measurement } = await plantPython([...own, ...cells], code, folder, options);
  return { rows: measurement.rows, answers };
}

/** Plants mistakes with every cell of the grid as a check, and chooses the cells that would notice most. */
export async function advise(
  opened: Opened,
  gridFile: string | undefined,
  options: PlantOptions & { limit?: number; show?: boolean },
): Promise<Advice> {
  const grid = findGrid(opened, gridFile);
  const { run } = grid;
  const kinds = opened.declared ? byRunner(opened.declared) : undefined;
  if (kinds && ('js' in run ? kinds.python : kinds.js).length > 0)
    throw new Unusable('The grid calls one language and the checks another. Keep them in two lists.');
  const points = pointsOf(grid);
  const { rows, answers } =
    'js' in run
      ? await tryJs(opened, { ...grid, run }, options)
      : await tryPython(opened, { ...grid, run }, points, options);

  const left: { row: Row; at: number[] }[] = [];
  for (const row of rows) {
    // A mistake that stops the code from loading is noticed by any check, but only if there is one.
    const noticed =
      row.outcome === 'noticed' &&
      (row.noticedBy.length === 0 || row.noticedBy.some((id) => !id.startsWith(GRID)));
    if (!noticed) left.push({ row, at: row.noticedBy.map((id) => Number(id.slice(GRID.length))) });
  }
  const lookups = next(
    left.map((l) => l.at),
    points,
    options.limit,
  );
  const reachable = left.filter((l) => l.at.length > 0).length;
  return {
    before: rows.length - left.length,
    planted: rows.length,
    lookups: options.show
      ? lookups.map((l) => ({
          ...l,
          codeSays: shown(answers[points.indexOf(l.inputs)], String(grid.step), grid.step),
        }))
      : lookups,
    outOfReach: left
      .filter((l) => l.at.length === 0)
      .map((l) => ({ file: l.row.mistake.file, line: l.row.mistake.line })),
    complete: (lookups.at(-1)?.total ?? 0) === reachable,
  };
}
