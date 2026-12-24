import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { plantPython, runPython } from '../src/cli/python.ts';
import type { DeclaredCheck, PythonCall } from '../src/core/list.ts';
import { measure } from '../src/core/measure.ts';
import { EXERCISES, exercise, root } from './exercises.ts';

const folder = resolve(root, 'tests/python');
const source = { title: 'T', where: 'p. 1', url: 'https://example.org/' };
type PythonCheck = Omit<DeclaredCheck, 'run'> & { run: PythonCall };
const FUNCTIONS = { 'wind-chill': 'wind_chill', 'sea-depth': 'sea_depth', 'kidney-egfr': 'egfr' };

const python = process.env.KNOWN_ANSWER_PYTHON || 'python3';
const missing = spawnSync(python, ['--version']).status !== 0;

describe.skipIf(missing)('Python', () => {
  it('passes its own tests', { timeout: 120_000 }, () => {
    const run = spawnSync(python, ['-B', resolve(folder, 'test_known_answer.py')], { encoding: 'utf8' });
    expect(run.stderr).toMatch(/\nOK/);
  });

  it.each(EXERCISES)(
    'plants and notices the same mistakes in $name as TypeScript',
    {
      timeout: 60_000,
    },
    async ({ name, target, printed }) => {
      const checks: PythonCheck[] = printed.map((p, i) => ({
        id: `cell-${i}`,
        claim: `cell ${i}`,
        source,
        expected: p.expected,
        tolerance: p.expected === 'refuses' ? undefined : p.tolerance,
        toleranceReason: 'half a digit',
        run: { python: `formulas.py:${FUNCTIONS[name]}`, args: Object.values(p.inputs) },
      }));
      const { published } = await exercise(name, target, printed);
      const here = (await measure(published)).rows;
      const all = (await plantPython(checks, ['formulas.py'], folder, { max: 2000, seed: 1 })).measurement
        .rows;
      // The file holds all three formulas; the others are never run by these checks.
      const lines = { 'wind-chill': [5, 9], 'sea-depth': [12, 17], 'kidney-egfr': [20, 28] }[
        name
      ] as number[];
      const there = all.filter(
        ({ mistake: m }) => m.line >= (lines[0] as number) && m.line <= (lines[1] as number),
      );
      const words: Record<string, string> = { or: '||', if: '?' };
      // The order within a line differs where JavaScript writes the question before its answers.
      const say = (rows: typeof here, translate: boolean) =>
        rows
          .map(({ mistake: m, outcome, noticedBy }) =>
            JSON.stringify([
              m.kind,
              translate ? (words[m.was] ?? m.was) : m.was,
              m.kind === 'and-or' ? '' : m.now,
              outcome,
              noticedBy,
            ])
              .replaceAll('temp_f', 'tempF')
              .replaceAll('latitude_deg', 'latitudeDeg'),
          )
          .sort();
      expect(say(there, true)).toEqual(say(here, false));
    },
  );

  it('gives numbers that JSON cannot hold, and says when an answer is not one value', async () => {
    const ask = (expected: DeclaredCheck['expected'], ...args: number[]) =>
      runPython(
        [{ id: 'a', claim: 'a', source, expected, run: { python: 'formulas.py:wind_chill', args } }],
        folder,
      );
    expect(await ask(5, 60, 10)).toMatchObject([{ verdict: 'fail', actual: Number.NaN }]);
    expect(await ask('refuses', 60, 10)).toMatchObject([{ verdict: 'match', actual: 'refuses' }]);
    expect((await ask(5))[0]?.error).toMatch(/TypeError: wind_chill\(\) missing 2/);
  });

  describe('that cannot be found', () => {
    const before = process.env.KNOWN_ANSWER_PYTHON;
    afterEach(() => {
      if (before === undefined) delete process.env.KNOWN_ANSWER_PYTHON;
      else process.env.KNOWN_ANSWER_PYTHON = before;
    });
    it('is named in the message', async () => {
      process.env.KNOWN_ANSWER_PYTHON = '/no/such/python';
      const check = { id: 'a', claim: 'a', source, expected: 1, run: { python: 'formulas.py:egfr' } };
      await expect(runPython([check], folder)).rejects.toThrow(
        'no Python was found (looked for "/no/such/python"). Install Python 3.9 or later',
      );
    });
  });
});
