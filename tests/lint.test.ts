import { describe, expect, it } from 'vitest';
import { windChill } from '../data/printed.ts';
import type { Check, Group } from '../src/core/check.ts';
import { lint, RULES, type RuleId } from '../src/core/lint.ts';
import { groups as ours } from '../src/proof/checks.ts';
import { printedChecks } from './exercises.ts';

const run = (checks: Check[], facts = {}) => lint([{ id: 'g', title: 'G', about: '', checks }], facts);
const fired = (rule: RuleId, checks: Check[], facts = {}) =>
  run(checks, facts).findings.filter((f) => f.rule === rule);
let n = 0;
const check = (changes: Partial<Check>): Check => ({
  id: `c${++n}`,
  claim: `claim ${n}`,
  source: { title: 'T', where: 'p. 1', url: 'https://example.org/a' },
  expected: 5,
  run: () => 5,
  ...changes,
});

describe('every rule has an example that sets it off and one that does not', () => {
  for (const rule of RULES) {
    it(rule.id, () => {
      const loud = lint(rule.fires.groups, rule.fires);
      expect(loud.findings.map((f) => f.rule)).toContain(rule.id);
      expect(loud.findings.filter((f) => f.level === 'fix' && f.rule !== rule.id)).toEqual([]);
      const quiet = lint(rule.quiet.groups, rule.quiet);
      expect(quiet.findings.filter((f) => f.rule === rule.id)).toEqual([]);
      expect(quiet.findings.filter((f) => f.level === 'fix')).toEqual([]);
      for (const f of loud.findings)
        for (const text of [f.saw, f.matters, f.todo]) expect(text).toMatch(/[.!?]$/);
    });
  }
});

describe('own-repository', () => {
  const urls = [
    'git@github.com:Someone/Tool.git',
    'https://www.npmjs.com/package/@me/tool',
    'https://tool.example/',
  ];
  it.each([
    'https://github.com/someone/tool/blob/main/README.md',
    'https://github.com/someone/tool',
    'https://raw.githubusercontent.com/someone/tool/main/a.csv',
    'https://someone.github.io/tool/proof',
    'https://cdn.jsdelivr.net/gh/someone/tool@1/a.csv',
    'https://cdn.jsdelivr.net/npm/@me/tool@1.0/data.json',
    'https://unpkg.com/@me/tool/data.json',
    'https://tool.example/data',
    'http://localhost:4000/a',
    'http://127.0.0.1/a',
    'file:///home/me/a.csv',
  ])('%s is this project', (url) =>
    expect(
      fired('own-repository', [check({ source: { title: 'T', where: 'x', url } })], { repository: { urls } }),
    ).toHaveLength(1),
  );
  it.each([
    'https://github.com/someone/toolbox',
    'https://github.com/else/tool',
    'https://else.github.io/tool',
    'https://unpkg.com/@me/other/data.json',
    'https://example.org/github.com/someone/tool',
  ])('%s is not', (url) =>
    expect(
      fired('own-repository', [check({ source: { title: 'T', where: 'x', url } })], { repository: { urls } }),
    ).toEqual([]),
  );
  it('says when it cannot tell', () =>
    expect(run([check({})]).cannotTell.map((c) => c.rule)).toEqual(
      expect.arrayContaining(['own-repository', 'same-commit']),
    ));
});

describe('stopped-clock', () => {
  const same = (values: number[], tolerance: number) =>
    values.map((expected) => check({ expected, tolerance, toleranceReason: 'r' }));
  it('finds nothing in the 216 cells of the wind chill chart', () =>
    expect(
      fired(
        'stopped-clock',
        printedChecks(() => 0, windChill),
      ),
    ).toEqual([]));
  it('names zero and the average', () => {
    expect(fired('stopped-clock', same([0.1, -0.1, 0.2], 0.3))[0]).toMatchObject({
      level: 'fix',
      saw: expect.stringContaining('always answers 0 would pass all 3'),
    });
    expect(fired('stopped-clock', same([10, 11, 12], 1))[0]?.saw).toContain('11, their average');
  });
  it('is a look when half would pass, and silent below that', () => {
    expect(fired('stopped-clock', same([5, 5, 80, 90], 0.5))[0]?.level).toBe('look');
    expect(fired('stopped-clock', same([5, 5, 70, 80, 90], 0.5))).toEqual([]);
  });
  it('looks at one check that zero would pass', () =>
    expect(fired('stopped-clock', same([0.3], 0.5))[0]).toMatchObject({
      level: 'look',
      saw: expect.stringContaining('An answer of 0'),
    }));
  it('sees a list where every answer is yes', () =>
    expect(
      fired(
        'stopped-clock',
        [1, 2, 3].map(() => check({ expected: true })),
      )[0],
    ).toMatchObject({ level: 'fix' }));
});

describe('wider-than-the-source', () => {
  const wide = (printed: string | undefined, expected: number, tolerance: number) =>
    run([check({ printed, expected, tolerance, toleranceReason: 'r' })]);
  const rules = (r: ReturnType<typeof run>) =>
    r.findings.map((f) => f.rule).filter((x) => x === 'wider-than-the-source');
  it('uses the printed zeros when it has them, and is lenient without', () => {
    expect(rules(wide('2.50', 2.5, 0.05))).toHaveLength(1);
    expect(rules(wide(undefined, 2.5, 0.05))).toHaveLength(0);
  });
  it('cannot tell with 300 to within 50, and can with 300 to within 60', () => {
    expect(wide('300', 300, 50).cannotTell.map((c) => c.rule)).toContain('wider-than-the-source');
    expect(rules(wide('300', 300, 60))).toHaveLength(1);
  });
  it('knows a stated uncertainty', () =>
    expect(rules(wide('6.674 30(15)', 6.6743, 0.00015))).toHaveLength(0));
});

describe('our own list', () => {
  const report = lint(ours, { repository: { urls: ['https://github.com/AnupKumarJha/known-answer'] } });
  it('has nothing to fix', () => expect(report.findings.filter((f) => f.level === 'fix')).toEqual([]));
  it('has only the findings that docs/VALIDATION.md explains', () =>
    expect(report.findings.map((f) => `${f.rule}: ${f.checks.join(', ')}`)).toMatchInlineSnapshot(`
      [
        "wider-than-the-source: strd-Mavro-sd",
        "wider-than-the-source: strd-Michelso-sd",
      ]
    `));
});

it('takes 5,000 checks without slowing down', () => {
  const checks = Array.from({ length: 5000 }, (_, i) =>
    check({ expected: i, tolerance: 0.5, toleranceReason: 'r', inputs: { i } }),
  );
  const groups: Group[] = [{ id: 'g', title: 'G', about: '', checks }];
  const start = performance.now();
  lint(groups);
  expect(performance.now() - start).toBeLessThan(1500);
});
