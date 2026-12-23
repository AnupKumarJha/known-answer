import { describe, expect, it } from 'vitest';
import { buildSwitched, compile } from '../src/cli/bundle.ts';
import { measure } from '../src/core/measure.ts';
import { asPrinted, gridChecks, gridPoints, next } from '../src/core/next.ts';
import { Switch } from '../src/core/switch.ts';
import { EXERCISES, printedChecks, root } from './exercises.ts';

const STEP = { 'wind-chill': 1, 'sea-depth': 0.01, 'kidney-egfr': 1 } as const;
type Formula = (...args: unknown[]) => number;

/** For each mistake that `start` does not notice, the points at which the code's own rounded answers would. */
async function lookups(name: keyof typeof STEP, start: number[] = []) {
  const { target, printed } = EXERCISES.find((e) => e.name === name) as (typeof EXERCISES)[number];
  const folder = `${root}/src/formulas`;
  const { body, sites } = await buildSwitched({
    entry: `export { ${target} as target } from './${name}.ts';`,
    folder,
    targets: [`${folder}/${name}.ts`],
  });
  const make = compile<{ target: Formula }>(body);
  const points = printed.map((p) => p.inputs);
  const answers = points.map((p) => make(new Switch(sites.length), () => ({})).target(...Object.values(p)));
  const load = (ka: Switch) => {
    const f = make(ka, () => ({})).target;
    return [
      ...gridChecks(points, STEP[name], answers, (p) => f(...Object.values(p))),
      ...printedChecks(f, printed)
        .filter((_, i) => start.includes(i))
        .map((c) => ({ ...c, id: 'known' })),
    ];
  };
  const { rows } = await measure({ sites, load });
  const before = rows.filter((r) => r.noticedBy.includes('known')).length;
  const noticedAt = rows.map((r) => (r.noticedBy.includes('known') ? [] : r.noticedBy.map(Number)));
  const found = next(noticedAt, points);
  return {
    before,
    of: rows.length,
    reach: before + (found.at(-1)?.total ?? 0),
    picks: found.map((l) => [Object.values(l.inputs).join(' '), l.notices]),
  };
}

describe('the place to look next, for the three demo formulas', () => {
  it('wind chill, starting from the one value the Weather Service prints as text', async () => {
    const at = EXERCISES[0].printed.findIndex((p) => p.inputs.tempF === 0 && p.inputs.windMph === 15);
    expect(await lookups('wind-chill', [at])).toEqual({
      before: 34,
      of: 84,
      reach: 72,
      picks: [
        ['-40 10', 28],
        ['-40 5', 7],
        ['15 30', 3],
      ],
    });
  });
  it('wind chill, starting from nothing: four cells do the work of 216', async () => {
    expect(await lookups('wind-chill')).toEqual({
      before: 0,
      of: 84,
      reach: 72,
      picks: [
        ['15 30', 60],
        ['40 20', 9],
        ['-40 10', 2],
        ['-40 5', 1],
      ],
    });
  });
  it('sea depth', async () => {
    const found = await lookups('sea-depth');
    expect(found.reach).toBe(162);
    expect(found.picks).toEqual([
      ['7000 60', 155],
      ['6000 30', 6],
      ['6000 0', 1],
    ]);
  });
  it('kidney', async () => {
    const found = await lookups('kidney-egfr');
    expect([found.reach, found.of]).toEqual([96, 105]);
    expect(found.picks.map((p) => p[1])).toEqual([65, 15, 8, 4, 3, 1]);
  });
});

describe('next', () => {
  const points = [{ x: 0 }, { x: 1 }, { x: 2 }];
  it('takes the earlier of two equals, and stops when nothing more can be noticed', () => {
    expect(next([[1, 2], [1, 2], [0], []], points)).toEqual([
      { inputs: { x: 1 }, notices: 2, total: 2 },
      { inputs: { x: 0 }, notices: 1, total: 3 },
    ]);
    expect(next([[1, 2], [0]], points, 1)).toHaveLength(1);
    expect(next([], points)).toEqual([]);
    expect(next([[]], points)).toEqual([]);
  });
  it('lays out a grid like a printed table: rows first, then columns', () => {
    expect(gridPoints({ row: [1, 2], column: [5, 6] })).toEqual([
      { row: 1, column: 5 },
      { row: 1, column: 6 },
      { row: 2, column: 5 },
      { row: 2, column: 6 },
    ]);
  });
  it('rounds as the source does, and expects no answer where the code gives none', () => {
    expect(asPrinted(-19.398, 1)).toBe(-19);
    expect(asPrinted(1059.2539, 0.01)).toBeCloseTo(1059.25, 10);
    expect(asPrinted(Number.NaN, 1)).toBe('refuses');
    expect(asPrinted('stage 3', 1)).toBe('stage 3');
  });
  it('gives checks that pass on the code they came from', async () => {
    const checks = gridChecks([{ x: 0.4 }, { x: 0.6 }], 1, [0.4, 0.6], (p) => p.x);
    expect(await Promise.all(checks.map((c) => c.run()))).toEqual([0.4, 0.6]);
    expect(checks.map((c) => c.expected)).toEqual([0, 1]);
  });
});
