import { readFileSync } from 'node:fs';
import * as fc from 'fast-check';
import { beforeAll, describe, expect, it } from 'vitest';
import type { Group } from '../src/core/check.ts';
import { measure, type Row, SEED, tally } from '../src/core/measure.ts';
import { KINDS, type Kind } from '../src/core/mistakes.ts';
import {
  listed,
  makeReport,
  markdown,
  paragraph,
  percent,
  type Report,
  readingSentence,
  shown,
} from '../src/core/say.ts';
import { version } from '../src/core/version.ts';
import { EXERCISES, exercise, root } from './exercises.ts';

const FORBIDDEN = /validat|verif|correct|proven|proof|accura|certif/i;
const END = 'It does not show that the code is right.';
let report: Report;

beforeAll(async () => {
  const [wind] = EXERCISES;
  const cell = wind.printed.filter((p) => p.inputs.tempF === 0 && p.inputs.windMph === 15);
  const { published } = await exercise(wind.name, wind.target, cell);
  const groups: Group[] = [
    {
      id: 'g',
      title: 'G',
      about: '',
      checks: [
        {
          id: 'cell-0',
          claim: 'c',
          source: { title: 'NWS Wind Chill Chart', where: 'x', url: 'https://www.weather.gov/' },
          expected: -19,
          run: () => 0,
        },
      ],
    },
  ];
  report = makeReport({
    groups,
    measurement: await measure(published),
    language: 'typescript',
    seed: SEED,
    sources: { 'wind-chill.ts': readFileSync(`${root}/src/formulas/wind-chill.ts`, 'utf8') },
  });
});

describe('the report for one published wind chill value', () => {
  it('counts what was noticed', () =>
    expect(report).toMatchObject({
      checks: { total: 1, match: 1, differs: 0 },
      mistakes: { planned: 84, planted: 84, noticed: 34, share: 0.4048, interval: [0.3062, 0.5117] },
      outcomes: { noticed: 34, 'within-tolerance': 8, 'no-change': 42, 'never-run': 0 },
      files: [{ file: 'wind-chill.ts', planted: 84, noticed: 34 }],
      power: [{ check: 'cell-0', notices: 34 }],
    }));
  it('says so in one paragraph', () =>
    expect(paragraph(report)).toBe(
      'We compared the code with 1 value published outside this project (NWS Wind Chill Chart). It agreed within the stated tolerance. To see whether this check would notice a mistake, we planted 84 single mistakes in 1 file, one at a time: swapped, dropped and doubled digits, slipped decimal points, wrong signs and comparisons, and other slips. The check noticed 34 of 84 (40%; 95% interval 31% to 51%). Mistakes on lines 3 and 5 can go unnoticed; the report lists them. None of the unnoticed mistakes were read. This describes what the checks would notice. It does not show that the code is right. Known Answer 0.1.0, seed 20261224.',
    ));
  it('gives the same as Markdown tables', () => {
    const text = markdown(report);
    expect(text).toContain('| `if (tempF > 50 \\|\\| windMph <= 3) return NaN;`'.slice(2));
    expect(text).toContain('| Noticed | 34 |');
    expect(text).toContain('| two digits swapped | 17 | 7 |');
  });
  it('has the version of the package', () =>
    expect(version).toBe(JSON.parse(readFileSync(`${root}/package.json`, 'utf8')).version));
});

const kinds = Object.keys(KINDS) as Kind[];
const row = fc
  .record({
    site: fc.nat(30),
    kind: fc.constantFrom(...kinds),
    outcome: fc.constantFrom('noticed', 'within-tolerance', 'no-change', 'never-run'),
    file: fc.constantFrom('a.ts', 'b.ts'),
    line: fc.integer({ min: 1, max: 9 }),
  })
  .map(
    ({ outcome, ...m }): Row => ({
      mistake: { ...m, column: 1, key: JSON.stringify(m), to: 1, was: '1', now: '2' },
      outcome: outcome as Row['outcome'],
      noticedBy: outcome === 'noticed' ? ['c0'] : [],
    }),
  );
const anyReport = fc
  .record({
    rows: fc.array(row, { minLength: 1, maxLength: 60 }),
    checks: fc.integer({ min: 1, max: 12 }),
    differing: fc.nat(3),
    sourceless: fc.nat(12),
    extra: fc.nat(3000),
    read: fc.nat(20),
  })
  .map(({ rows, checks, differing, sourceless, extra, read }) => {
    const ids = Array.from({ length: checks }, (_, i) => `c${i}`);
    return makeReport({
      groups: [
        {
          checks: ids.map((id, i) => ({
            id,
            claim: id,
            expected: 1,
            source: { title: `Source ${i % 9}`, where: '', url: '' },
            knownDifference: 'the source has a misprint',
          })),
        },
      ],
      measurement: tally(rows, rows.length + extra, 0),
      differing: ids.slice(0, differing),
      language: 'typescript',
      seed: 1,
      sources: { 'a.ts': 'x\ny | `z`' },
      findings: ids.slice(0, sourceless).map((id) => ({
        rule: 'no-outside-source' as const,
        level: 'fix' as const,
        checks: [id],
        saw: '',
        matters: '',
        todo: '',
      })),
      read: { drawn: read, cannotMatter: 0, needsACheck: Math.min(read, 3), outOfScope: 0 },
    });
  });

describe('for any report', () => {
  it('never uses a word that claims more than was measured, and always ends with what is not shown', async () => {
    await fc.assert(
      fc.property(anyReport, (r) => {
        for (const text of [paragraph(r), markdown(r)]) {
          expect(text).not.toMatch(FORBIDDEN);
          expect(text).toContain(END);
          expect(text).not.toMatch(/undefined|NaN|\[object| {2}[^|]/);
        }
      }),
      { numRuns: 500 },
    );
  });
  it('puts poor reach in the second sentence', async () => {
    await fc.assert(
      fc.property(anyReport, (r) => {
        const second = paragraph(r).split(/(?<=\.) /)[1] ?? '';
        const poor = r.places.reached * 2 < r.places.planted;
        expect(second.startsWith('The checks reach fewer than half')).toBe(poor);
      }),
    );
  });
  it('states values that differ, and why', async () => {
    await fc.assert(
      fc.property(anyReport, (r) => {
        for (const d of r.checks.differences)
          expect(paragraph(r)).toContain(`${d.check} (“the source has a misprint”)`);
      }),
    );
  });
});

describe('small words', () => {
  it('never rounds up to all or down to none', () => {
    expect(percent(1999, 2000)).toBe('99%');
    expect(percent(2000, 2000)).toBe('100%');
    expect(percent(1, 2000)).toBe('under 1%');
    expect(percent(0, 5)).toBe('0%');
  });
  it('lists', () => expect([listed([]), listed([1]), listed([1, 2, 3])]).toEqual(['', '1', '1, 2 and 3']));
  it('shows one digit more than the source prints', () => {
    expect(shown(-19.398, '-19', -19)).toBe('-19.4');
    expect(shown(1059.2539, '1059.254', 1059.254)).toBe('1059.2539');
    expect(shown(6.674e-11, '6.674 30(15)e-11', 6.6743e-11)).toBe('6.674e-11');
    expect(shown(0.000001, '0.0', 0)).toBe('0.000001');
    expect(shown(Number.NaN, '5', 5)).toBe('NaN');
    expect(shown(undefined, '5', 5)).toBe('nothing');
  });
});

describe('a report on several files', () => {
  const made = (outcomes: [file: string, line: number, outcome: Row['outcome'], noticedBy?: string[]][]) => {
    const rows = outcomes.map(([file, line, outcome, noticedBy = []], i): Row => {
      const mistake = { key: `${i}`, site: i, kind: 'digit-swap' as Kind, to: 1, was: '12', now: '21' };
      return { mistake: { ...mistake, file, line, column: 1 }, outcome, noticedBy };
    });
    const check = (id: string) => ({
      id,
      claim: id,
      source: { title: 'T', where: 'w', url: 'https://x.org' },
    });
    return makeReport({
      groups: [{ checks: ['a', 'b'].map((id) => ({ ...check(id), expected: 1 })) }],
      measurement: tally(rows, rows.length, 0),
      language: 'typescript',
      seed: SEED,
      sources: { 'a.ts': 'one\r\n  two  \r\nthree', 'b.ts': 'x' },
    });
  };

  it('lists lines in the order of files and lines, with their text', () => {
    const r = made([
      ['b.ts', 1, 'no-change'],
      ['a.ts', 3, 'never-run'],
      ['a.ts', 2, 'within-tolerance'],
      ['a.ts', 2, 'noticed', ['b']],
      ['a.ts', 1, 'noticed'],
    ]);
    expect(r.lines).toEqual([
      { file: 'a.ts', line: 2, text: 'two', planted: 2, noticed: 1 },
      { file: 'a.ts', line: 3, text: 'three', planted: 1, noticed: 0 },
      { file: 'b.ts', line: 1, text: 'x', planted: 1, noticed: 0 },
    ]);
    // Code that no longer loads is noticed by whichever check runs.
    expect(r.power).toEqual([
      { check: 'a', notices: 1 },
      { check: 'b', notices: 2 },
    ]);
    expect(r.places).toEqual({ planted: 5, reached: 4 });
    expect(r.outcomes).toEqual({ noticed: 2, 'within-tolerance': 1, 'no-change': 1, 'never-run': 1 });
    expect(paragraph(r)).toContain('The 3 mistakes that went unnoticed are on 3 lines of 2 files');
  });
  it('names no line when nothing went unnoticed', () => {
    const text = paragraph(made([['a.ts', 1, 'noticed', ['a']]]));
    expect(text).toContain('noticed 1 of 1 (100%');
    expect(text).not.toMatch(/unnoticed|the report lists/);
  });
  it('counts what a reader found', () => {
    const read = { drawn: 6, cannotMatter: 1, needsACheck: 2, outOfScope: 1 };
    expect(readingSentence(read, 9)).toBe(
      '6 of the 9 unnoticed mistakes were read: 1 can never change an answer, 2 need another check, 1 is out of scope, 2 have no finding yet.',
    );
    expect(readingSentence({ ...read, drawn: 0 }, 9)).toBe('None of the unnoticed mistakes were read.');
    expect(readingSentence(read, 0)).toBe('');
  });
});

it('shows answers of any size beside the printed value', () => {
  expect(shown(1234.5678, '1,234.6', 1234.6)).toBe('1234.57');
  expect(shown(0.0000123, '0.00', 0)).toBe('0.0000123');
  expect(shown(0, '0.00', 0)).toBe('0.000');
  expect(shown(-2.5e17, undefined, 1)).toBe('-250000000000000000');
  expect(shown(6.67430001e-11, '6.674e-11', 6.674e-11)).toBe('6.6743e-11');
  expect([shown(Number.NaN, '1', 1), shown(undefined, '1', 1), shown(true, undefined, true)]).toEqual([
    'NaN',
    'nothing',
    'true',
  ]);
});
