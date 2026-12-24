import * as fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import strdSets from '../data/strd.json' with { type: 'json' };
import {
  mean,
  meanInterval,
  normalQuantile,
  pairedDifference,
  signFlip,
  standardDeviation,
  tQuantile,
  wilson,
} from '../src/core/numbers.ts';
import { roundingHalfWidth } from '../src/core/width.ts';

const relative = (a: number, b: number) => Math.abs(a - b) / Math.abs(b);
const ulp = (x: number) => 2 ** (Math.floor(Math.log2(Math.abs(x))) - 52);

describe('NIST certified values, stricter than the proof list can be', () => {
  // The shared rule allows 1e-12 of slack, which is wider than the certified digits of most of these files.
  for (const set of strdSets) {
    it(set.name, () => {
      const storage = ulp(Math.max(...set.values.map(Math.abs))) / 2;
      const limited = ['Mavro', 'Michelso', 'NumAcc3', 'NumAcc4'].includes(set.name);
      const sd = Number(set.sd);
      if (limited) expect(Math.abs(standardDeviation(set.values) - sd)).toBeLessThanOrEqual(storage);
      else expect(relative(standardDeviation(set.values), sd)).toBeLessThan(2e-14);
      expect(Math.abs(mean(set.values) - Number(set.mean))).toBeLessThanOrEqual(
        Math.max(storage, roundingHalfWidth(set.mean).half),
      );
    });
  }
});

const pairOfCounts = fc
  .integer({ min: 1, max: 5000 })
  .chain((n) => fc.tuple(fc.integer({ min: 0, max: n }), fc.constant(n)));

describe('wilson', () => {
  it('stays between 0 and 1, holds the share, widens with confidence and mirrors', async () => {
    await fc.assert(
      fc.property(pairOfCounts, fc.double({ min: 0.5, max: 0.9999, noNaN: true }), ([x, n], confidence) => {
        const [low, high] = wilson(x, n, confidence);
        const [wideLow, wideHigh] = wilson(x, n, confidence + (1 - confidence) / 2);
        const [mirrorLow, mirrorHigh] = wilson(n - x, n, confidence);
        expect(low).toBeGreaterThanOrEqual(0);
        expect(high).toBeLessThanOrEqual(1);
        expect(low).toBeLessThanOrEqual(x / n);
        expect(high).toBeGreaterThanOrEqual(x / n);
        expect(wideLow).toBeLessThanOrEqual(low);
        expect(wideHigh).toBeGreaterThanOrEqual(high);
        expect(mirrorLow).toBeCloseTo(1 - high, 12);
        expect(mirrorHigh).toBeCloseTo(1 - low, 12);
      }),
    );
  });
  it('knows nothing from nothing, and is exact at the ends', () => {
    expect(wilson(0, 0)).toEqual([0, 1]);
    expect(wilson(0, 10)[0]).toBe(0);
    expect(wilson(10, 10)[1]).toBe(1);
  });
  it('refuses counts and confidences that make no sense', () => {
    for (const [x, n] of [
      [-1, 5],
      [6, 5],
      [1.5, 5],
      [1, Number.NaN],
    ] as const)
      expect(() => wilson(x, n)).toThrow(/whole numbers/);
    expect(() => wilson(1, 5, 95)).toThrow(/for example 0.95/);
  });
});

describe('quantiles', () => {
  it('are symmetric and rise with p', async () => {
    const p = fc.double({ min: 1e-9, max: 0.4999, noNaN: true });
    await fc.assert(
      fc.property(p, fc.integer({ min: 1, max: 200 }), (q, df) => {
        // 1 - q is rounded, which matters far out, so the mirror is compared loosely.
        expect(relative(normalQuantile(1 - q), -normalQuantile(q))).toBeLessThan(1e-6);
        expect(relative(tQuantile(1 - q, df), -tQuantile(q, df))).toBeLessThan(1e-5);
        expect(normalQuantile(q)).toBeLessThan(normalQuantile(q * 1.0001));
        // t has heavier tails than the normal curve.
        expect(tQuantile(q, df)).toBeLessThan(normalQuantile(q));
      }),
    );
  });
  it('agree with the two cases that have a formula', () => {
    // One degree of freedom is the Cauchy curve; two have the closed form (2p-1) sqrt(2 / (4p(1-p))).
    for (const p of [0.6, 0.9, 0.99, 0.9999]) {
      expect(relative(tQuantile(p, 1), Math.tan(Math.PI * (p - 0.5)))).toBeLessThan(1e-11);
      expect(relative(tQuantile(p, 2), (2 * p - 1) * Math.sqrt(1 / (2 * p * (1 - p))))).toBeLessThan(1e-11);
    }
  });
  it('are 0 in the middle and refuse the ends', () => {
    expect(normalQuantile(0.5)).toBe(0);
    expect(tQuantile(0.5, 3)).toBe(0);
    for (const p of [0, 1, -1, Number.NaN]) expect(() => normalQuantile(p)).toThrow(/between 0 and 1/);
    expect(() => tQuantile(0.9, 0)).toThrow(/above 0/);
  });
});

describe('pairedDifference', () => {
  const count = fc.integer({ min: 0, max: 400 });
  it('changes sign when the lists trade places, and holds the difference', async () => {
    await fc.assert(
      fc.property(count, count, count, count, (both, onlyFirst, onlySecond, neither) => {
        const a = pairedDifference({ both, onlyFirst, onlySecond, neither });
        const b = pairedDifference({ both, onlyFirst: onlySecond, onlySecond: onlyFirst, neither });
        expect(b.difference).toBeCloseTo(-a.difference, 12);
        expect(b.interval[0]).toBeCloseTo(-a.interval[1], 12);
        expect(b.interval[1]).toBeCloseTo(-a.interval[0], 12);
        expect(a.interval[0]).toBeLessThanOrEqual(a.difference);
        expect(a.interval[1]).toBeGreaterThanOrEqual(a.difference);
        expect(a.interval[0]).toBeGreaterThanOrEqual(-1 - 1e-12);
        expect(a.interval[1]).toBeLessThanOrEqual(1 + 1e-12);
      }),
    );
  });
  it('says nothing about nothing', () =>
    expect(pairedDifference({ both: 0, onlyFirst: 0, onlySecond: 0, neither: 0 }).interval).toEqual([-1, 1]));
});

describe('signFlip', () => {
  it('counts every pattern once', async () => {
    await fc.assert(
      fc.property(fc.array(fc.integer({ min: -50, max: 50 }), { minLength: 1, maxLength: 10 }), (d) => {
        const { patterns, larger, equal, twoSided } = signFlip(d);
        const sum = Math.abs(d.reduce((a, b) => a + b, 0));
        const sums = Array.from({ length: 2 ** d.length }, (_, k) =>
          d.reduce((a, x, i) => a + ((k >> i) & 1 ? -x : x), 0),
        );
        expect(patterns).toBe(sums.length);
        expect(larger).toBe(sums.filter((s) => s > sum).length);
        expect(equal).toBe(sums.filter((s) => s === sum).length);
        expect(twoSided).toBe(sums.filter((s) => Math.abs(s) >= sum).length / sums.length);
      }),
    );
  });
  it('treats decimals that differ only by rounding as equal', () =>
    expect(signFlip([0.1, 0.2, -0.3, 0.7])).toMatchObject({ equal: 2 }));
  it('refuses too many, none, or a missing number', () => {
    expect(() => signFlip([])).toThrow(/between 1 and 20/);
    expect(() => signFlip(Array(21).fill(1))).toThrow(/between 1 and 20/);
    expect(() => signFlip([1, Number.NaN])).toThrow(/must be a number/);
  });
});

it('meanInterval centres on the mean and narrows with less confidence', () => {
  const wide = meanInterval([1, 2, 3, 4], 0.99);
  const narrow = meanInterval([1, 2, 3, 4], 0.8);
  expect(wide.mean).toBe(2.5);
  expect((wide.interval[0] + wide.interval[1]) / 2).toBeCloseTo(2.5, 12);
  expect(narrow.interval[0]).toBeGreaterThan(wide.interval[0]);
  expect(() => meanInterval([1])).toThrow(/two values/);
});

describe('against other programs', () => {
  // Worked out to 40 digits with mpmath's incomplete beta function.
  it.each([
    [0.975, 300_000, 1.9599718921421827],
    [0.999, 1_234_567, 3.090238907790054],
    [1e-9, 40, -7.704012082026669],
    [0.6, 2.5, 0.2814595127485476],
  ])('tQuantile(%d, %d)', (p, df, wanted) => expect(relative(tQuantile(p, df), wanted)).toBeLessThan(1e-11));

  it('gives the t interval of a small sample', () => {
    // 1 to 5: mean 3, standard error 0.70711, t(0.975, 4) = 2.776445 as in every printed table.
    const r = meanInterval([1, 2, 3, 4, 5]);
    expect(r.mean).toBe(3);
    expect(r.t).toBeCloseTo(3 / Math.sqrt(0.5), 12);
    expect(r.interval[1] - 3).toBeCloseTo(2.776445 * Math.sqrt(0.5), 6);
    expect(3 - r.interval[0]).toBeCloseTo(2.776445 * Math.sqrt(0.5), 6);
    expect(meanInterval([1, 2, 3, 4, 5], 0.9).interval[1] - 3).toBeCloseTo(2.131847 * Math.sqrt(0.5), 6);
    expect(() => meanInterval([1, 2], 95)).toThrow(/for example 0.95/);
    expect(() => meanInterval([1])).toThrow(/at least two values/);
    expect(() => mean([])).toThrow(/at least one value/);
    expect([mean([7]), standardDeviation([4, 4])]).toEqual([7, 0]);
  });
});
