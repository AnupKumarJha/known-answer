import { transformSync } from 'esbuild';
import { describe, expect, it } from 'vitest';
import { buildSwitched, compile } from '../src/cli/bundle.ts';
import type { Check } from '../src/core/check.ts';
import { instrument } from '../src/core/instrument.ts';
import { type Bench, CannotMeasure, countBy, measure } from '../src/core/measure.ts';
import { EXERCISES, exercise, source } from './exercises.ts';

type Exports = Record<string, (...args: never[]) => unknown>;

/** A bench from a few lines of TypeScript and a function that makes checks from its exports. */
function bench(code: string, checks: (m: Exports) => Check[]): Bench {
  const { code: switched, sites } = instrument(code, 'small.ts');
  const js = transformSync(switched, { loader: 'ts', format: 'cjs' }).code;
  const make = compile<Exports>(
    `const module={exports:{}},exports=module.exports;${js};return module.exports;`,
  );
  return { sites, load: (ka) => checks(make(ka, () => ({}))) };
}
const check = (id: string, expected: Check['expected'], run: Check['run'], tolerance = 0): Check => ({
  id,
  claim: id,
  source,
  expected,
  tolerance,
  toleranceReason: 'a test',
  run,
});

describe('the three formulas, every mistake', () => {
  // Totals fixed before this engine was written, by the prototype and by an independent Python engine.
  const totals = {
    'wind-chill': { tests: 55, mistakes: 84, unit: 84, printed: 72 },
    'sea-depth': { tests: 30, mistakes: 170, unit: 162, printed: 162 },
    'kidney-egfr': { tests: 44, mistakes: 105, unit: 105, printed: 96 },
  };
  for (const e of EXERCISES) {
    it(e.name, async () => {
      const { published, unitTests, tests } = await exercise(e.name, e.target, e.printed);
      const a = await measure(unitTests);
      const b = await measure(published);
      const noticed = (m: typeof a) => m.rows.filter((r) => r.outcome === 'noticed').length;
      expect({ tests, mistakes: a.planted, unit: noticed(a), printed: noticed(b) }).toEqual(totals[e.name]);
      expect(a.setAsideAsText).toBe(0);
    });
  }

  it('misses nine mistakes in the wind chill limits, which no cell of the chart reaches', async () => {
    const e = EXERCISES[0];
    const { published } = await exercise(e.name, e.target, e.printed);
    const missed = (await measure(published)).rows.filter((r) => r.outcome !== 'noticed');
    expect(missed.filter((r) => r.mistake.line === 3)).toHaveLength(9);
    expect(missed.filter((r) => r.mistake.line === 5)).toHaveLength(3);
  });
});

describe('outcomes', () => {
  it('tells the four apart', async () => {
    const small = bench(
      'export function f(x: number) {\n  if (x > 100)\n    return x * 7;\n  return x * 0 + 5.001;\n}',
      (m) => [check('five', 5, () => m.f?.(2 as never) as number, 0.01)],
    );
    const { rows } = await measure(small);
    const by = (line: number, was: string) =>
      rows.filter((r) => r.mistake.line === line && r.mistake.was === was);
    expect(by(3, '7').map((r) => r.outcome)).toEqual(['never-run', 'never-run', 'never-run']);
    expect(by(4, '0').map((r) => r.outcome)).toEqual(['noticed']);
    expect(by(2, '100').map((r) => [r.mistake.now, r.outcome])).toContainEqual(['1000', 'no-change']);
    expect(by(4, '5.001').map((r) => [r.mistake.now, r.outcome])).toContainEqual([
      '5.0001',
      'within-tolerance',
    ]);
  });

  it('counts a crash and an endless loop as noticed', async () => {
    const small = bench(
      'export function f(xs: number[][]) {\n  let t = 0;\n  let i = 0;\n  while (i < xs.length) {\n    t += xs[i]![0]!;\n    i += 1;\n  }\n  return t;\n}',
      (m) => [check('sum', 6, () => m.f?.([[1], [2], [3]] as never) as number)],
    );
    const { rows } = await measure(small);
    const how = (line: number, now: string) =>
      rows.find((r) => r.mistake.line === line && r.mistake.now === now)?.how;
    expect(how(6, '0')).toBe('hung');
    expect(how(4, '<=')).toBe('crashed');
    expect(how(5, '-=')).toBe('differs');
  });

  it('stops an endless loop even when the code swallows the error', async () => {
    const small = bench(
      'export function f() {\n  try {\n    for (let i = 0; i < 3; i += 1) {}\n  } catch {}\n  return 1;\n}',
      (m) => [check('one', 1, () => m.f?.() as number)],
    );
    const row = (await measure(small)).rows.find(
      (r) => r.mistake.line === 3 && r.mistake.was === '1' && r.mistake.now === '0',
    );
    expect(row).toMatchObject({ outcome: 'noticed', how: 'hung' });
  });

  it('plants mistakes in numbers that are read once, when the file loads', async () => {
    const small = bench('const RATE = 0.5;\nexport const f = (x: number) => x * RATE;', (m) => [
      check('half', 4, () => m.f?.(8 as never) as number),
      check('zero', 0, () => m.f?.(0 as never) as number),
    ]);
    const { rows } = await measure(small);
    expect(rows.filter((r) => r.mistake.line === 1).every((r) => r.outcome === 'noticed')).toBe(true);
    expect(rows[0]?.noticedBy).toEqual(['half']);
  });

  it('sees past an answer that the code keeps from one check to the next', async () => {
    const small = bench(
      'let kept: number | undefined;\nconst table = () => (kept ??= 2 * 3);\nexport const f = (x: number) => table() + x;',
      (m) => [
        check('weak', 0, () => ((m.f?.(0 as never) as number) > 0 ? 0 : 1)),
        check('strong', 7, () => m.f?.(1 as never) as number),
      ],
    );
    const { rows } = await measure(small);
    expect(rows.filter((r) => r.mistake.line === 2).every((r) => r.noticedBy.includes('strong'))).toBe(true);
  });

  it('sets aside places that hold text, and counts them', async () => {
    const small = bench(
      'export const f = (a: string, n: number) => (a + "x").length + n * 2 + (a + a).length;',
      (m) => [check('text', 9, () => m.f?.('ab' as never, 1 as never) as number)],
    );
    const m = await measure(small);
    expect(m.setAsideAsText).toBe(1);
    expect(m.planned).toBe(m.planted);
  });
});

describe('the draw and the counts', () => {
  const small = () =>
    bench('export const f = (x: number) => 1.2345 * x + 6.789;', (m) => [
      check('a', 8.0235, () => m.f?.(1 as never) as number, 1e-9),
    ]);
  it('plants a seeded sample in the order of the source', async () => {
    const all = await measure(small());
    const some = await measure(small(), { max: 10, seed: 5 });
    expect(some.planted).toBe(10);
    expect(some.planned).toBe(all.planted);
    const order = some.rows.map((r) => all.rows.findIndex((a) => a.mistake.key === r.mistake.key));
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(await measure(small(), { max: 10, seed: 5 })).toEqual(some);
    expect((await measure(small(), { max: 10, seed: 6 })).rows).not.toEqual(some.rows);
  });
  it('adds up by kind', async () => {
    const { rows } = await measure(small());
    expect(countBy(rows, (m) => m.kind).reduce((n, k) => n + k.planted, 0)).toBe(rows.length);
  });
});

describe('when nothing can be learned', () => {
  const refuses = async (b: Bench, message: RegExp) => {
    await expect(measure(b)).rejects.toThrow(CannotMeasure);
    await expect(measure(b)).rejects.toThrow(message);
  };
  const f = 'export const f = (x: number) => x + 1;';
  it('refuses a list that already fails', () =>
    refuses(
      bench(f, (m) => [check('a', 5, () => m.f?.(1 as never) as number), check('b', 6, () => 7)]),
      /^2 checks already fail \(a, b\), so nothing can be learned from planting mistakes\. Fix them, or explain them with knownDifference and codeGives\./,
    ));
  it('refuses answers that change from run to run', () => {
    let n = 0;
    return refuses(
      bench(f, () => [{ ...check('a', 0, () => n++), knownDifference: 'moves' }]),
      /different answer each time/,
    );
  });
  it('refuses code with nothing to change', () =>
    refuses(
      bench('export const f = (x: string) => x;', () => [check('a', 1, () => 1)]),
      /no number, sign or comparison/,
    ));
  it('refuses an empty list', () =>
    refuses(
      bench(f, () => []),
      /no checks/,
    ));
  it('refuses when only text could be changed', () =>
    refuses(
      bench('export const f = (a: string, b: string) => a + b;', (m) => [
        check('a', 'xy', () => m.f?.('x' as never, 'y' as never) as string),
      ]),
      /holds text/,
    ));
  it('says so when the code does not load', () =>
    refuses(
      bench('throw new Error("no data file");', () => []),
      /does not load: no data file/,
    ));
  it('gives a check that already differs no say', async () => {
    const m = await measure(
      bench(f, (e) => [{ ...check('a', 5, () => e.f?.(1 as never) as number), knownDifference: 'known' }]),
    );
    expect(m.share).toBe(0);
    expect(m.rows[0]?.outcome).toBe('within-tolerance');
  });
});

it('bundles several files with places numbered in the order of their names', async () => {
  const folder = new URL('./fixtures/two-files/', import.meta.url).pathname;
  const { sites, body } = await buildSwitched({
    entry: "export { total } from './b.ts';",
    folder,
    targets: [`${folder}b.ts`, `${folder}a.ts`],
  });
  expect(sites.map((s) => [s.id, s.file, s.text])).toEqual([
    [0, 'a.ts', '1.5'],
    [1, 'b.ts', '*'],
    [2, 'b.ts', '4'],
  ]);
  expect(body).not.toMatch(/\beval\b|\bFunction\(/);
});

it('allows a mistake twenty times the turns of a long loop before calling it endless', async () => {
  const turns =
    'export function f(n: number) {\n  let s = 0;\n  while (n-- > 0) s += 1;\n  return s * 5.25;\n}';
  const long = bench(turns, (m) => [check('a', 1050, () => m.f?.(200 as never) as number)]);
  const { rows } = await measure(long, { loopLimit: 10 });
  const factor = rows.filter((r) => r.mistake.was === '5.25');
  expect(factor.length).toBeGreaterThan(1);
  expect(factor.map((r) => r.how)).toEqual(factor.map(() => 'differs'));
});

it('does not plant anything when an expected value is not the printed one', async () => {
  const wrong = bench('export const f = () => 0.0975;', (m) => [
    { ...check('depth', 0.0975, () => m.f?.() as number), printed: '0.0957' },
  ]);
  await expect(measure(wrong)).rejects.toThrow(/^depth: "printed" is 0\.0957 and "expected" is 0\.0975/);
});
