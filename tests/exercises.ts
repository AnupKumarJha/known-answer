/** The three formulas with their AI-written tests and printed answers, as benches. Shared by several test files. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { kidneyEgfr, type Printed, seaDepth, windChill } from '../data/printed.ts';
import { buildSwitched, compile } from '../src/cli/bundle.ts';
import type { Check } from '../src/core/check.ts';
import type { Bench } from '../src/core/measure.ts';
import { Switch } from '../src/core/switch.ts';
import { type CollectedTest, miniVitest, testFileIn } from '../src/web/mini-vitest.ts';

export const root = resolve(import.meta.dirname, '..');
export const source = { title: 'a test', where: 'here', url: 'https://example.org/' };
export const EXERCISES = [
  { name: 'wind-chill', target: 'windChill', printed: windChill },
  { name: 'sea-depth', target: 'seaDepth', printed: seaDepth },
  { name: 'kidney-egfr', target: 'egfr', printed: kidneyEgfr },
] as const;

type Formula = (...args: unknown[]) => number;
interface Loaded {
  target: Formula;
}

export const declined = (v: number) => (Number.isNaN(v) ? 'refuses' : v);

export const printedChecks = (target: Formula, printed: readonly Printed[]): Check[] =>
  printed.map((p, i) => ({
    id: `cell-${i}`,
    claim: `cell ${i}`,
    source,
    expected: p.expected,
    tolerance: p.expected === 'refuses' ? undefined : p.tolerance,
    toleranceReason: 'half a digit',
    inputs: p.inputs,
    run: () =>
      p.expected === 'refuses'
        ? declined(target(...Object.values(p.inputs)))
        : target(...Object.values(p.inputs)),
  }));

const testCheck = (test: CollectedTest): Check => ({
  id: test.name,
  claim: test.name,
  source,
  expected: true,
  run: () => {
    test.run();
    return true;
  },
});

/** Builds the pair of benches for one exercise: the printed answers and the AI's tests. */
export async function exercise(name: string, target: string, printed: readonly Printed[]) {
  const reply = readFileSync(resolve(root, `study/demo-tests/${name}.reply.txt`), 'utf8');
  const folder = resolve(root, 'src/formulas');
  const { body, sites } = await buildSwitched({
    entry: `${testFileIn(reply)}\nexport { ${target} as target };`,
    folder,
    targets: [resolve(folder, `${name}.ts`)],
    external: ['vitest'],
  });
  const make = compile<Loaded>(body, name);
  const load = (ka: Switch) => {
    const { tests, api } = miniVitest();
    return { tests, target: make(ka, () => api).target };
  };
  const published: Bench = { sites, load: (ka) => printedChecks(load(ka).target, printed) };
  const unitTests: Bench = { sites, load: (ka) => load(ka).tests.map(testCheck) };
  return { sites, published, unitTests, tests: load(new Switch(sites.length)).tests.length };
}
