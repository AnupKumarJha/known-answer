import { transformSync } from 'esbuild';
import * as fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { compile } from '../src/cli/bundle.ts';
import { instrument } from '../src/core/instrument.ts';
import { planMistakes } from '../src/core/mistakes.ts';
import { Switch } from '../src/core/switch.ts';

const wrap = (js: string) => `const module={exports:{}},exports=module.exports;${js};return module.exports;`;
const tsconfigRaw = { compilerOptions: { experimentalDecorators: true } };
const js = (code: string) => transformSync(code, { loader: 'ts', format: 'cjs', tsconfigRaw }).code;

/** Runs a module as written, and again through the switch, and returns both exports. */
function both(code: string) {
  const { code: switched, sites } = instrument(code, 'a.ts');
  const none = new Switch(sites.length);
  const nothing = () => ({});
  type M = Record<string, (...a: unknown[]) => unknown>;
  return {
    plain: compile<M>(wrap(js(code)))(none, nothing),
    switched: compile<M>(wrap(js(switched)))(none, nothing),
    sites,
    text: switched,
    with: (site: number, to: number | string) =>
      compile<M>(wrap(js(switched)))(new Switch(sites.length, site, to), nothing),
  };
}

describe('a build without a mistake', () => {
  const leaf = fc.oneof(
    fc.constantFrom('x', 'y', 'xs[i]', 'o.a'),
    fc.double({ min: 0, max: 1e6, noNaN: true }).map((v) => String(v).replace('+', '')),
    fc.nat(5000).map(String),
  );
  const expression = fc.letrec<{ e: string }>((tie) => ({
    e: fc.oneof(
      { maxDepth: 6 },
      leaf,
      fc
        .tuple(tie('e'), fc.constantFrom('+', '-', '*', '/', '%'), tie('e'))
        .map(([a, op, b]) => `(${a}) ${op} ${b}`),
      fc
        .tuple(tie('e'), fc.constantFrom('+', '-', '*', '/'), tie('e'))
        .map(([a, op, b]) => `${a}${op}(${b})`),
      fc.tuple(tie('e'), tie('e')).map(([a, b]) => `(${a}) ** (${b})`),
      tie('e').map((a) => `(-(${a}))`),
      fc.tuple(tie('e'), tie('e'), tie('e')).map(([a, b, c]) => `(${a} < ${b} ? ${b} : ${c})`),
      fc
        .tuple(fc.constantFrom('min', 'max', 'atan2'), tie('e'), tie('e'))
        .map(([f, a, b]) => `Math.${f}(${a}, ${b})`),
      fc
        .tuple(fc.constantFrom('abs', 'sin', 'floor', 'log10', 'sqrt'), tie('e'))
        .map(([f, a]) => `Math.${f}(${a})`),
    ),
  })).e;

  it('gives bit for bit the same answers, for random arithmetic', async () => {
    await fc.assert(
      fc.property(expression, fc.double(), fc.double(), (e, x, y) => {
        const code = `export const f = (x: number, y: number, xs: number[], i: number, o: { a: number }) => ${e};`;
        const { plain, switched } = both(code);
        const args = [x, y, [x, y, 7], 1, { a: 0.1 }];
        expect(Object.is(plain.f?.(...args), switched.f?.(...args))).toBe(true);
      }),
      { numRuns: 400 },
    );
  });

  it('survives the syntax real TypeScript is written in', () => {
    const { plain, switched, text } = both(`
import type { Nothing } from './nothing.ts';
enum Level { Low = 1, High = 10 }
interface Shape { sides: 4; area?: (n: number) => number }
type Pair<T> = [T, T] | { [key: string]: T };
declare const later: number;
const table = { 1: 'one', 60: 'sixty', 'a b': 3, [2 + 1]: 'three', two(n = 2) { return n * 2; }, get five() { return 5; } } as const;
function identity<T extends number>(value: T): T { return value satisfies number; }
abstract class Base { protected abstract size: number; static count = 7; }
class Box extends Base {
  static readonly #secret = 41;
  protected size = 3;
  constructor(private readonly width = 2, public height?: number) { super(); }
  get area(): number { return this.width * (this.height ?? 1) * this.size; }
  static open() { return Box.#secret + 1; }
  grow(by: number): this { this.size += by; return this; }
}
const overload: { (a: number): number } = (a) => a!;
function* count(to: number) { for (let i = 0; i < to; i++) { const got: number = yield i * 2; if (got > 100) return; } }
async function wait(ms: number) { const v = (await Promise.resolve(ms)) * 2 || (await Promise.resolve(1)); return v; }
const label = (n: number) => { outer: for (const a of [1, 2, 3]) { for (const b in { x: 1 }) { if (a > n) break outer; else continue outer; } } return n; };
const pick = (n: number) => { switch (n) { case 1: return 'a'; case 2: case 3: return 'b'; default: return \`n is \${n * 2} \${n > 1 ? 'x' : 'y'}\`; } };
const sum = ({ a = 5, b: { c = 6 } = {} }: { a?: number; b?: { c?: number } }, [d = 7]: number[] = []) => a + c * d;
const short = (a?: number[]) => a?.[0]?.toFixed(2) ?? 'none';
const big = 10n ** 3n - 1n;
const flags = 0xff & ~0b11 | 1_000;
const re = /\\d{2,3}[+*/-]/g;
let once: number | undefined; const lazy = () => (once ??= 3);
do { var n0 = 1; } while (false)
while (n0 < 5) n0 += 1
export { table };
export const out = () => [
  Level.High, identity(3), new Box(2, 4).grow(1).area, Box.open(), Base.count, overload(2), [...count(4)], label(2),
  pick(1), pick(3), pick(9), sum({}), sum({ a: 1, b: { c: 2 } }, [3]), short([1.234]), short(), String(big), flags,
  '12+345*'.replace(re, '-'), lazy(), n0, table.two(), table.five, Object.keys(table), -(2 ** 2), (-2) ** 2, 2 ** -1,
  1 - -1, typeof -1, void 0, 7 / 2 /* a comment */ * 3 // and another
    + 1,
];
export default wait;
`);
    expect(switched.out?.()).toEqual(plain.out?.());
    expect(text).not.toMatch(/\beval\b|\bFunction\(/);
    // A key, an enum and a type are not places.
    expect(text).toContain("{ 1: 'one', 60: 'sixty'");
    expect(text).toContain('enum Level { Low = 1, High = 10 }');
    expect(text).toContain('sides: 4');
  });

  it('leaves decorators alone', () => {
    const { text } = both(
      'const d = (n: number) => (t: unknown, k?: unknown) => {};\n@d(3) class A { x = 4; }\nexport const f = () => new A().x;',
    );
    expect(text).toContain('@d(3)');
  });

  it('reads plain JavaScript and JSX', () => {
    expect(instrument('const f = (a) => a * 2; module.exports = { f };', 'a.js').sites).toHaveLength(2);
    expect(instrument('export const A = () => <b title="2">{1 + 2}</b>;', 'a.jsx').code).toContain(
      '<b title="2">',
    );
    expect(instrument('#!/usr/bin/env node\nconst a = 5;\n', 'a.mjs').code).toMatch(/^#!\/usr/);
  });
});

describe('a build with one mistake', () => {
  it('leaves out brackets as if they had been deleted from the text, whatever stands around them', () => {
    for (const [expression, without] of [
      ['a - (b + c) * d', 'a - b + c * d'],
      ['a / (b - c) / d', 'a / b - c / d'],
      ['a * (b + c) ** 2 - d', 'a * b + c ** 2 - d'],
      ['-a + (b - c) * d + 1', '-a + b - c * d + 1'],
      ['(a ** b) ** c * d', 'a ** b ** c * d'],
      ['d - (-b + c) * a', 'd - -b + c * a'],
    ] as const) {
      const head = 'export const f = (a: number, b: number, c: number, d: number) => ';
      const { sites, with: plant } = both(`${head}${expression};`);
      const { plain } = both(`${head}${without};`);
      const site = sites.find((s) => s.place === 'brackets');
      expect(site, expression).toBeDefined();
      const args = [3.1, 2.7, 1.3, 0.9];
      expect(plant(site?.id ?? -1, 'removed').f?.(...args), expression).toBe(plain.f?.(...args));
    }
  });

  it('changes what `was` and `now` say it changes', () => {
    // Every mistake in a sum of ten kinds of place: planted by the switch, and typed into the source by hand.
    const code =
      'export const f = (a: number, b: number, xs: number[], i: number) => (a < b ? a * 2.5 : -b) + xs[i]! / 60 + Math.max(a, 3) - Math.floor(b);';
    const { sites, with: plant } = both(code);
    let compared = 0;
    for (const m of planMistakes(sites)) {
      const site = sites[m.site];
      if (!site || ['cases-swapped', 'sign-lost'].includes(m.kind)) continue;
      const typed = code.slice(0, site.start) + m.now + code.slice(site.end);
      const args = [1.25, 4.75, [10, 20, 30], 1];
      expect(plant(m.site, m.to).f?.(...args), m.key).toBe(both(typed).plain.f?.(...args));
      compared++;
    }
    expect(compared).toBeGreaterThanOrEqual(30);
  });

  it('keeps `&&` and `||` from evaluating a side they should skip', () => {
    const { switched, sites } = both('export const f = (o?: { a: number }) => o && o.a > 1 || false;');
    expect(switched.f?.(undefined)).toBe(false);
    expect(sites.map((s) => s.place)).toContain('logic');
  });

  it('changes `total += x` in a variable, a field and a list', () => {
    const {
      sites,
      switched,
      with: plant,
    } = both(
      'export const f = () => { const o = { t: 10 }; const xs = [10]; const i = 0; let v = 10; v += 3; o.t += 3; xs[i] += 3; return [v, o.t, xs[0]]; };',
    );
    expect(switched.f?.()).toEqual([13, 13, 13]);
    const signs = sites.filter((s) => s.text === '+=');
    expect(signs).toHaveLength(3);
    expect(signs.map((s) => plant(s.id, '-').f?.())).toEqual([
      [7, 13, 13],
      [13, 7, 13],
      [13, 13, 7],
    ]);
  });
});

describe('positions and errors', () => {
  it('counts lines and columns from 1, also after wide characters', () => {
    const { sites } = instrument('// ×°\nconst µ = 1.5;\n', 'a.ts');
    expect(sites[0]).toMatchObject({ line: 2, column: 11, text: '1.5' });
  });
  it('names the file and line it cannot read', () => {
    expect(() => instrument('const = 5;', 'broken.ts')).toThrow(/^broken\.ts could not be read: .*\(1:6\)/);
    expect(() => instrument('const $ka = 5;', 'taken.ts')).toThrow(/already uses the name \$ka/);
  });
  it('numbers places from where the last file stopped', () => {
    expect(instrument('export const a = 5;', 'a.ts', 12).sites[0]?.id).toBe(12);
  });
});
