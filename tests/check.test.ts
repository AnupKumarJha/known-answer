import { describe, expect, it } from 'vitest';
import { agrees, type Check, mistyped, runAll, runCheck, slack, summarise } from '../src/core/check.ts';
import { source } from './exercises.ts';

const check = (answer: unknown, changes: Partial<Check> = {}): Check => ({
  id: 'c',
  claim: 'c',
  source,
  expected: 5,
  run: () => answer as number,
  ...changes,
});
const verdict = async (answer: unknown, changes: Partial<Check> = {}) =>
  (await runCheck(check(answer, changes))).verdict;

describe('agreement', () => {
  it('ends exactly at the tolerance, with a hair for binary rounding', () => {
    expect(agrees({ expected: 0.3 }, 0.1 + 0.2)).toBe(true);
    expect(agrees({ expected: 5, tolerance: 0.5 }, 5.5)).toBe(true);
    expect(agrees({ expected: 5, tolerance: 0.5 }, 4.5)).toBe(true);
    expect(agrees({ expected: 5, tolerance: 0.5 }, 5.500001)).toBe(false);
    expect(agrees({ expected: 5 }, 5.000001)).toBe(false);
  });
  it('allows the same hair for every size above 1, and the hair of 1 below', () => {
    expect([slack(0.001), slack(1), slack(-2000)]).toEqual([1e-12, 1e-12, 2e-9]);
    expect(agrees({ expected: 1e6 }, 1e6 + 5e-7)).toBe(true);
    expect(agrees({ expected: 1e6 }, 1e6 + 5e-6)).toBe(false);
  });
  it('never takes a missing number, another kind of value or infinity', async () => {
    for (const answer of [Number.NaN, Number.POSITIVE_INFINITY, '5', true, undefined, null])
      expect(await verdict(answer)).toBe('fail');
    expect(await verdict(1, { expected: true })).toBe('fail');
    expect(await verdict('low', { expected: 'low' })).toBe('match');
  });
});

describe('running', () => {
  it('says by how much, how long and why not', async () => {
    let clock = 0;
    const now = () => {
      clock += 7;
      return clock;
    };
    expect(await runCheck(check(3), now)).toMatchObject({ verdict: 'fail', actual: 3, difference: 2, ms: 7 });
    expect((await runCheck(check(8))).difference).toBe(3);
    const crash = check(0, {
      run: () => {
        throw new Error('no wind');
      },
    });
    expect(await runCheck(crash, now)).toMatchObject({ verdict: 'error', error: 'no wind', ms: 7 });
    expect(await verdict(3, { knownDifference: 'printed wrongly' })).toBe('differs');
  });
  it('counts every verdict', async () => {
    const crash = check(0, { run: () => Promise.reject('gone') });
    const checks = [check(5), check(5), check(3), check(3, { knownDifference: 'x' }), crash];
    const seen: string[] = [];
    const results = await runAll(
      [{ id: 'g', title: 'G', about: '', checks }],
      (r) => void seen.push(r.verdict),
    );
    expect(seen).toEqual(['match', 'match', 'fail', 'differs', 'error']);
    expect(summarise(results)).toEqual({ total: 5, match: 2, differs: 1, fail: 1, error: 1 });
    expect(summarise([])).toEqual({ total: 0, match: 0, differs: 0, fail: 0, error: 0 });
  });
});

describe('a value typed beside its printed text', () => {
  const typed = (printed: string, expected: Check['expected'], changes: Partial<Check> = {}) =>
    mistyped({ printed, expected, ...changes });
  it.each([
    ['-19', -19],
    ['\u221219', -19],
    ['1,059.254', 1059.254],
    ['0.8500', 0.85],
    ['.5', 0.5],
    ['6.674 30(15) x 10^-11', 6.6743e-11],
    ['9.109e-31', 9.109e-31],
    ['about 5', 7],
    ['refuses', 'refuses'],
  ])('%s and %s are the same, or cannot be compared', (printed, expected) =>
    expect(typed(printed, expected)).toBeUndefined(),
  );
  it.each([
    ['0.0957', 0.0975],
    ['-19', 19],
    ['-19', -19.4],
    ['4.3', 0.043],
    ['9.109e-31', 9.19e-31],
    ['5', 0],
  ])('%s and %s are not', (printed, expected) => {
    expect(typed(printed, expected)).toMatch(/not the same number/);
    expect(typed(printed, expected, { conversion: ' ' })).toMatch(/not the same number/);
    expect(typed(printed, expected, { conversion: 'another unit' })).toBeUndefined();
  });
  it('makes the check an error, even when the code gives the wrong value too', async () => {
    const result = await runCheck(check(0.0975, { printed: '0.0957', expected: 0.0975 }));
    expect(result).toMatchObject({ verdict: 'error', error: expect.stringMatching(/0\.0957.*0\.0975/) });
  });
  it.each(['-19', '0,141827', ' 5 ', '1e3', '.5'])('%j is a number in quotes', (expected) =>
    expect(mistyped({ expected })).toMatch(/without quotes/),
  );
  it.each(['refuses', 'low', '', 'NaN', 'v1.2', '1.2.3', '-'])('%j is a word', (expected) =>
    expect(mistyped({ expected })).toBeUndefined(),
  );
});

describe('a stated difference', () => {
  const stated = { expected: 3.23, tolerance: 0.005, knownDifference: 'cut off', codeGives: 3.2386 };
  it('covers the answer it explains and no other', async () => {
    expect(await verdict(3.238628, stated)).toBe('differs');
    expect(await verdict(3.23, stated)).toBe('match');
    expect(await verdict(3.25, stated)).toBe('fail');
    expect(await verdict(9999, stated)).toBe('fail');
    expect(await verdict(Number.NaN, stated)).toBe('fail');
  });
  it('may be that the code declines', async () => {
    expect(await verdict(Number.NaN, { knownDifference: 'out of range', codeGives: 'refuses' })).toBe(
      'differs',
    );
    expect(await verdict(7, { knownDifference: 'out of range', codeGives: 'refuses' })).toBe('fail');
  });
});
