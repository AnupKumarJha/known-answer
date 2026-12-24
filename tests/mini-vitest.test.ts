/** The stand-in for Vitest that the site uses, against what Vitest itself counted (study/mistake-first/results.csv). */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildSwitched, compile } from '../src/cli/bundle.ts';
import { Switch } from '../src/core/switch.ts';
import { failing, miniVitest, testFileIn } from '../src/web/mini-vitest.ts';
import { EXERCISES, exercise, root } from './exercises.ts';

const FIRST = resolve(root, 'study/mistake-first');
const kept = readFileSync(resolve(FIRST, 'results.csv'), 'utf8')
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((line) => line.split(','));

/** Which tests of a reply fail on this version of the code. */
async function run(reply: string, formula: string, code: string) {
  const text = testFileIn(reply).replaceAll(`'./${formula}.ts'`, JSON.stringify(code));
  const { body } = await buildSwitched({ entry: text, folder: root, external: ['vitest'] });
  const { tests, api } = miniVitest();
  compile(body)(new Switch(0), () => api);
  return { count: tests.length, failed: new Set(failing(tests)) };
}

describe('the 48 replies are counted as Vitest counted them', () => {
  it.each(kept)('%s %s', async (_, id, formula, ...rest) => {
    const [tests, unseen, notices, defends, broken] = rest.slice(-7).map(Number);
    const reply = readFileSync(resolve(FIRST, `replies/${id}.reply.txt`), 'utf8');
    const famous = resolve(root, `src/formulas/${formula}.ts`);
    const right = existsSync(famous) ? famous : resolve(FIRST, `obscure/${formula}.ts`);
    const onWrong = await run(reply, formula as string, resolve(FIRST, `wrong/${id}.ts`));
    const onRight = await run(reply, formula as string, right);
    const count = (wrong: boolean, correct: boolean) =>
      Array.from({ length: onWrong.count }, (__, i) => i).filter(
        (i) => onWrong.failed.has(i) === wrong && onRight.failed.has(i) === correct,
      ).length;
    expect([
      onWrong.count,
      count(false, false),
      count(true, false),
      count(false, true),
      count(true, true),
    ]).toEqual([tests, unseen, notices, defends, broken]);
    expect(rest.at(-1)).toBe(notices ? 'yes' : 'no');
  });

  it('24 of 24 and 20 of 24', () => {
    const noticed = (arm: string) => kept.filter((r) => r[0] === arm && r.at(-1) === 'yes').length;
    expect([kept.length, noticed('famous'), noticed('obscure')]).toEqual([48, 24, 20]);
  });
});

it.each([
  ['wind-chill', 55],
  ['sea-depth', 30],
  ['kidney-egfr', 44],
])('the %s reply holds %i tests, and all pass on the correct code', async (name, count) => {
  const e = EXERCISES.find((x) => x.name === name) as (typeof EXERCISES)[number];
  expect((await exercise(e.name, e.target, e.printed)).tests).toBe(count);
  const reply = readFileSync(resolve(root, `study/demo-tests/${name}.reply.txt`), 'utf8');
  const { failed } = await run(reply, name, resolve(root, `src/formulas/${name}.ts`));
  expect([...failed]).toEqual([]);
});
