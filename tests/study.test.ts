/** The runner of study/PLAN.md on a small stand-in project, and the sentences its summary may use. */
import { spawnSync } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { csvLine, HEADER, readCsv, summarise } from '../scripts/study/summarise.ts';
import { root } from './exercises.ts';

const base = mkdtempSync(join(tmpdir(), 'known-answer-runner-'));
afterAll(() => rmSync(base, { recursive: true, force: true }));

const PROJECT = {
  'package.json': '{"name":"stand-in","type":"module","scripts":{"test":"vitest run"}}',
  'src/core/wind.ts': `/** Wind chill. */
export function windChill(tempF: number, windMph: number): number {
  if (tempF > 50 || windMph <= 3) return NaN;
  const v = windMph ** 0.16;
  return 35.74 + 0.6215 * tempF - 35.75 * v + 0.4275 * tempF * v;
}
`,
  'src/core/steps.ts': `export function steps(n: number): number {
  let i = 0;
  let total = 0;
  while (i < n) {
    i += 1;
    total += i;
  }
  return total;
}
export function stuck(n: number): number {
  // Out of sight of the guard on loops: only stopping the process ends it.
  if (n > 900) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0);
  return n;
}
export const label = (name: string) => 'the ' + name;
`,
  'src/proof/harness.ts': `import { runCheck as run } from ${JSON.stringify(resolve(root, 'src/core/check.ts'))};
export const runCheck = run;
`,
  'src/proof/checks.ts': `import { windChill } from '../core/wind.ts';
const source = { title: 'NWS', where: 'chart', url: 'https://www.weather.gov/' };
const check = (t: number, v: number, expected: number) => ({ id: 'c' + t + '/' + v, claim: 'x', source, expected, tolerance: 0.5, toleranceReason: 'whole degrees', run: () => windChill(t, v) });
export const groups = [{ id: 'g', title: 'G', about: '', checks: [check(0, 15, -19), check(-40, 10, -66), { ...check(5, 5, 99), id: 'known miss', knownDifference: 'on purpose' }] }];
`,
  'tests/wind.test.ts': `import { beforeEach, describe, expect, it } from 'vitest';
import { windChill } from '../src/core/wind.ts';
import { label, steps, stuck } from '../src/core/steps.ts';
let ready = 0;
beforeEach(() => { ready++; });
describe('wind', () => {
  it.each([[0, 15, -19.4], [30, 30, 15]])('%d and %d', (t, v, e) => { expect(windChill(t, v)).toBeCloseTo(e, 0); expect(ready).toBeGreaterThan(0); });
  it('declines', async () => { expect(windChill(51, 10)).toBeNaN(); });
  it.skip('is not there yet', () => { throw new Error('skipped'); });
});
it('steps', () => { expect(steps(4)).toBe(10); expect(label('end')).toBe('the end'); });
it('stands still', () => { expect(stuck(5)).toBe(5); expect(steps(1)).toBe(1); });
`,
  'tests/proof.test.ts': `import { it } from 'vitest'; it('belongs to the other list', () => {});`,
  'tests/program.test.ts': `import { spawnSync } from 'node:child_process'; import { it } from 'vitest'; it('starts', () => { spawnSync('true'); });`,
};

it('measures a small project, and the real test command agrees', { timeout: 180_000 }, () => {
  const project = join(base, 'stand-in');
  for (const [name, text] of Object.entries(PROJECT)) {
    mkdirSync(dirname(join(project, name)), { recursive: true });
    writeFileSync(join(project, name), text);
  }
  symlinkSync(resolve(root, 'node_modules'), join(project, 'node_modules'));
  const files = () =>
    readdirSync(project, { recursive: true }).filter((f) => !String(f).startsWith('node_modules'));
  const before = files();
  const out = join(base, 'results');
  const run = spawnSync(process.execPath, [resolve(root, 'scripts/study/run.ts'), '--out', out, project], {
    encoding: 'utf8',
  });
  expect(run.stderr + run.stdout).toMatch(/stand-in: \d+ mistakes planted, 1 test files, 2 known answers/);
  expect(files()).toEqual(before);
  const rows = readCsv(readFileSync(join(out, 'mistakes.csv'), 'utf8'));
  const summary = JSON.parse(readFileSync(join(out, 'summary.json'), 'utf8'));
  // One mistake at every place, since there are fewer than 400; text joined with + is not a place.
  expect(new Set(rows.map((r) => `${r.file}:${r.line}:${r.key?.split(':')[2]}`)).size).toBe(rows.length);
  expect(rows.some((r) => r.file === 'src/core/steps.ts' && r.line === '16')).toBe(false);
  expect(rows.filter((r) => r.unit_how === 'hung').length).toBeGreaterThan(0);
  expect(rows.filter((r) => r.file === 'src/core/steps.ts' && r.known_noticed === 'yes')).toEqual([]);
  expect(summary.realRuns).toEqual({ planted: 20, agree: 20 });
  expect(summary.measured[0].leftOut).toEqual([
    { item: 'tests/program.test.ts', why: 'starts another program or a browser' },
    { item: 'known miss', why: 'already marked as differing from its source' },
  ]);
});

describe('the summary', () => {
  /** Projects given as [both, only unit, only known, neither]. */
  const sentence = (...projects: [number, number, number, number][]) => {
    const folder = mkdtempSync(join(base, 'fixture-'));
    const rows = projects.flatMap((cells, p) =>
      cells.flatMap((n, cell) =>
        Array.from({ length: n }, () =>
          csvLine(
            HEADER.map((h) =>
              h === 'project'
                ? `p${p}`
                : h === 'unit_noticed' || h === 'unit_noticed_without_published'
                  ? ['yes', 'yes', 'no', 'no'][cell]
                  : h === 'known_noticed'
                    ? ['yes', 'no', 'yes', 'no'][cell]
                    : '',
            ) as string[],
          ),
        ),
      ),
    );
    writeFileSync(join(folder, 'mistakes.csv'), [csvLine(HEADER), ...rows].join('\r\n'));
    writeFileSync(join(folder, 'projects.json'), '[]');
    return summarise(folder).sentence;
  };
  const nine = (cells: (i: number) => [number, number, number, number]) =>
    Array.from({ length: 9 }, (_, i) => cells(i));

  it('says one of four things, and always the first sentence', () => {
    const more = sentence(...nine((i) => [50, 30 + i, 5, 15 - i]));
    expect(more).toMatch(
      /^Of 900 planted mistakes the AI's own tests missed 144\. The published values caught 45 of those 144\./,
    );
    expect(more).toMatch(/The AI's own tests noticed more\.$/);
    expect(sentence(...nine((i) => [50, 5, 30 + i, 15 - i]))).toMatch(/The known answers noticed more\.$/);
    expect(sentence(...nine((i) => [40, i % 2 ? 40 : 0, i % 2 ? 0 : 40, 20]))).toMatch(
      /Nine projects cannot tell the two apart\.$/,
    );
    expect(sentence(...nine((i) => [90, i % 3, 1, 9 - (i % 3)]))).toMatch(
      /Nine projects cannot tell the two apart\. Any difference is smaller than ten points\.$/,
    );
    expect(sentence([5, 1, 1, 3])).toMatch(/One project says nothing about the difference in general\.$/);
  });

  it('writes fields that a spreadsheet and a reader both get right', () => {
    expect(csvLine(['-', '+=', 'a,b', 'say "x"', -5, 'line\nbreak'])).toBe(
      `'-,'+=,"a,b","say ""x""",-5,"line\nbreak"`,
    );
    expect(readCsv('a,b\r\n"1,""2""",\r\n,3\r\n')).toEqual([
      { a: '1,"2"', b: '' },
      { a: '', b: '3' },
    ]);
  });
});
