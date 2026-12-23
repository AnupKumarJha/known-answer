import { describe, expect, it } from 'vitest';
import { parseNumber, roundingHalfWidth } from '../src/core/width.ts';

describe('roundingHalfWidth', () => {
  it.each([
    ['9712.653', 0.0005],
    ['2.50', 0.005],
    ['-19', 0.5],
    ['.215992', 5e-7],
    ['1.2e3', 50],
    ['1,059.254', 0.0005],
    ['1,234,567', 0.5],
    ['−19.4', 0.05],
    ['1.05 × 10^-3', 5e-6],
    ['  7 ', 0.5],
    ['\uFEFF2.5', 0.05],
  ])('%s', (printed, half) =>
    expect(roundingHalfWidth(printed)).toEqual({ half, from: 'last digit', ambiguous: false }),
  );
  it.each([
    ['6.674 30(15)e-11', 1.5e-15],
    ['1 234.567 89(11)', 0.00011],
    ['12(3)', 3],
  ])('%s states its own uncertainty', (printed, half) =>
    expect(roundingHalfWidth(printed)).toEqual({ half, from: 'stated uncertainty', ambiguous: false }),
  );
  it('says when trailing zeros could be padding', () => {
    expect(roundingHalfWidth('300')).toMatchObject({ half: 0.5, ambiguous: true });
    expect(roundingHalfWidth('300.0')).toMatchObject({ half: 0.05, ambiguous: false });
    expect(roundingHalfWidth('0').ambiguous).toBe(false);
  });
  it.each(['', '.', 'about 3', '1.2.3', '1,05', '3-4', '9'.repeat(10_000)])('refuses %.20s', (text) =>
    expect(() => roundingHalfWidth(text)).toThrow(/not one printed number/),
  );
});

describe('parseNumber', () => {
  it.each([
    ['-19.398', -19.398],
    [' 3\r\n', 3],
    ['\uFEFF3', 3],
    ['−5', -5],
    ['1.5D+03', 1500],
    ['1.5d-2', 0.015],
    ['+.5', 0.5],
    ['5.', 5],
    ['NaN', Number.NaN],
    ['NA', Number.NaN],
    ['Inf', Number.POSITIVE_INFINITY],
    ['-Infinity', Number.NEGATIVE_INFINITY],
  ])('%j', (text, value) => expect(parseNumber(text)).toEqual({ ok: true, value }));
  it.each([
    ['1,059.254', /Remove the thousands comma/],
    ['1.234,5', /comma as the decimal mark/],
    ['12,5', /comma as the decimal mark/],
    ['१२.५', /digits other than 0 to 9/],
    ['', /no text/],
    [' \n', /no text/],
    ['1e999', /too large/],
    ['0x1F', /is not a number/],
    ['12 13', /is not a number/],
    ['1_000', /is not a number/],
    ['x'.repeat(10_000), /^"x{40}\.\.\." is not a number/],
  ])('refuses %.20j and says why', (text, why) => {
    const result = parseNumber(text);
    expect(result.ok).toBe(false);
    expect(result.ok ? '' : result.why).toMatch(why);
  });
  it('answers at once on a long run of digits', () => {
    const start = performance.now();
    parseNumber('1'.repeat(100_000));
    parseNumber(`${'1,'.repeat(50_000)}x`);
    expect(performance.now() - start).toBeLessThan(200);
  });
});
