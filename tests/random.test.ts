import * as fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { draw, Mt19937, shuffle } from '../src/core/random.ts';
import fromPython from './fixtures/python-draws.json' with { type: 'json' };

describe('the same shuffle as Python', () => {
  it('for 200 seeds saved from random.Random(seed).shuffle, small and larger than 32 bits', () => {
    for (const [seed, shuffled] of fromPython as [number, number[]][])
      expect(
        shuffle(
          [...shuffled].sort((a, b) => a - b),
          new Mt19937(seed),
        ),
      ).toEqual(shuffled);
  });
});

it('draw takes the first few of a full shuffle', async () => {
  await fc.assert(
    fc.property(fc.array(fc.integer()), fc.nat(30), fc.nat(), (items, count, seed) => {
      const all = shuffle(items, new Mt19937(seed));
      expect(draw(items, count, new Mt19937(seed))).toEqual(all.slice(0, count));
      expect([...all].sort((a, b) => a - b)).toEqual([...items].sort((a, b) => a - b));
    }),
  );
});

describe('odd requests', () => {
  it('below(1) is always 0', () => expect(new Mt19937(3).below(1)).toBe(0));
  it('below(n) reaches both ends', () => {
    const random = new Mt19937(1);
    const seen = new Set(Array.from({ length: 200 }, () => random.below(5)));
    expect([...seen].sort()).toEqual([0, 1, 2, 3, 4]);
  });
  it('a key of zero is a key', () => expect(new Mt19937([0]).next32()).toBe(new Mt19937(0).next32()));
  it('refuses what it cannot do', () => {
    expect(() => new Mt19937([])).toThrow(/at least one/);
    expect(() => new Mt19937(1.5)).toThrow(/whole number/);
    for (const n of [0, -1, 1.5, 2 ** 32]) expect(() => new Mt19937(1).below(n)).toThrow(/whole number/);
  });
});
