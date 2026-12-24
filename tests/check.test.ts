import { describe, expect, it } from 'vitest';
import { agrees, type Check, runAll, runCheck, slack, summarise } from '../src/core/check.ts';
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
