import * as fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { instrument } from '../src/core/instrument.ts';
import { KINDS, type Kind, numberMistakes, planMistakes } from '../src/core/mistakes.ts';
import { BY_HAND, PROGRAM } from '../src/proof/by-hand.ts';

const plan = (code: string) => planMistakes(instrument(code, 'a.ts').sites);
const now = (text: string, kind?: Kind) =>
  numberMistakes(text)
    .filter((m) => !kind || m.kind === kind)
    .map((m) => m.now);

describe('the complete list written by hand', () => {
  it('is exactly what the engine finds', () => {
    const engine = plan(PROGRAM).map((m) => `${m.line} ${m.was} -> ${m.now}`);
    const hand = BY_HAND.flatMap(([line, was, becomes]) => becomes.map((b) => `${line} ${was} -> ${b}`));
    expect(hand).toHaveLength(38);
    expect([...engine].sort()).toEqual([...hand].sort());
  });
});

describe('numbers', () => {
  it('writes each slip as a person would type it', () => {
    expect(now('0.6215', 'digit-swap')).toEqual(['6.0215', '0.2615', '0.6125', '0.6251']);
    expect(now('60')).toEqual(['6', '0', '660', '600', '61', '59', '1', '3600']);
    expect(now('-1.82e-15'.slice(1), 'decimal-slip')).toEqual(['1.82e-14', '1.82e-16']);
    expect(now('1.82e-15', 'exponent-sign')).toEqual(['1.82e15']);
    expect(now('5e+3', 'exponent-sign')).toEqual(['5e-3']);
    expect(now('35.75', 'decimal-slip')).toEqual(['357.5', '3.575']);
    expect(now('0.5', 'decimal-slip')).toEqual(['0.05']);
    expect(now('512', 'decimal-slip')).toEqual(['5120', '51.2']);
    expect(now('500')).toContain('50');
    expect(now('273.15', 'unit-factor')).toEqual(['0']);
    expect(now('.7', 'digit-double')).toEqual(['0.77']);
  });
  it('has no decimal slip for a whole number below 10, and no off by one above 1000', () => {
    expect(now('7', 'decimal-slip')).toEqual([]);
    expect(now('7', 'off-by-one')).toEqual(['8', '6']);
    expect(now('1001', 'off-by-one')).toEqual([]);
    expect(now('0')).toEqual(['1']);
  });
  it('knows which unit factors people reach for instead', () => {
    const slips = (text: string) =>
      numberMistakes(text).flatMap((m) => (m.kind === 'unit-factor' ? [m.now] : []));
    // A slip that another kind gives first, such as 60 losing its 6, is counted there and not here.
    expect(
      ['3.6', '60', '3600', '24', '1440', '86400', '273.15', '10', '100', '1000', '0.1', '0.01', '0.001'].map(
        (t) => [t, ...slips(t)],
      ),
    ).toEqual([
      ['3.6', '1', '0.2777777777777778'],
      ['60', '1', '3600'],
      ['3600', '1', '60'],
      ['24', '1'],
      ['1440', '1', '60'],
      ['86400', '1', '3600'],
      ['273.15', '0'],
      ['10'],
      ['100', '1'],
      ['1000', '1'],
      ['0.1'],
      ['0.01', '1'],
      ['0.001', '1'],
    ]);
  });
  it('leaves hexadecimal, octal, binary and big whole numbers alone', () => {
    for (const text of ['0xff', '0b101', '0o17', '10n']) expect(numberMistakes(text)).toEqual([]);
  });
  it('gives no value twice, never the original, and `now` always reads back as `to`', async () => {
    const digits = fc.stringMatching(/^(0|[1-9]\d{0,8})(\.\d{1,8})?(e-?[1-9]\d?)?$/);
    await fc.assert(
      fc.property(digits, (text) => {
        const slips = numberMistakes(text);
        expect(new Set(slips.map((s) => s.to)).size).toBe(slips.length);
        for (const s of slips) {
          expect(s.to).not.toBe(Number(text));
          expect(Number(s.now)).toBe(s.to);
          expect(s.now).toMatch(/^(0|[1-9]\d*)(\.\d+)?(e-?\d+)?$/);
        }
      }),
    );
  });
});

describe('signs and names', () => {
  const pairs = (code: string) => plan(code).map((m) => [m.kind, m.was, m.now]);
  it('changes brackets only where the order of working changes', () => {
    const brackets = (code: string) =>
      pairs(code)
        .filter(([kind]) => kind === 'brackets')
        .map(([, was, b]) => `${was} -> ${b}`);
    expect(brackets('(a + b) * c')).toEqual(['(a + b) -> a + b']);
    expect(brackets('a - (b + c)')).toEqual(['(b + c) -> b + c']);
    expect(brackets('(a ** b) ** c')).toEqual(['(a ** b) -> a ** b']);
    expect(brackets('a + (b + c)')).toEqual([]);
    expect(brackets('(a * b) + c')).toEqual([]);
    expect(brackets('a * (b * c)')).toEqual([]);
    expect(brackets('(a + (b = 2)) * c')).toEqual([]);
  });
  it('knows the functions people confuse', () => {
    expect(pairs('Math.log10(x)')).toEqual([['log-base', 'log10', 'log']]);
    expect(pairs('Math.floor(x)').map((p) => p[2])).toEqual(['ceil', 'round']);
    expect(pairs('Math.abs(x)')).toEqual([['abs-lost', 'abs', 'nothing']]);
    expect(pairs('Math.sin(x)').map((p) => p[0])).toEqual(['angle-unit', 'angle-unit']);
    expect(pairs('Math.sqrt(x)')).toEqual([]);
  });
  it('swaps arguments only when both are plain and different', () => {
    expect(pairs('f(a, b)').map((p) => p[0])).toEqual(['arguments-swapped']);
    expect(pairs('f(a.x, b)').map((p) => p[0])).toEqual(['arguments-swapped']);
    expect(pairs('f(a, a)')).toEqual([]);
    expect(pairs('f(a, "text")')).toEqual([]);
  });
  it('every kind has words and an example, and every key is unique', () => {
    const code =
      'const y = (a - 1.5e-3) * Math.min(a, 60) / Math.log10(b) + Math.floor(-b) + Math.abs(x[i]) + Math.sin(c); export const z = a < b && c ? f(a, b) : 3.6;';
    const found = plan(code);
    expect(new Set(found.map((m) => m.kind)).size).toBe(Object.keys(KINDS).length);
    expect(new Set(found.map((m) => m.key)).size).toBe(found.length);
    for (const k of Object.values(KINDS)) expect(k.title && k.example).toBeTruthy();
  });
});
