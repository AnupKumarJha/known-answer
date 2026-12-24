// Draws the 48 mistake-first cases again, as RULE.md and RULE-2.md say, and compares with the draws that were kept.
// node scripts/study/redraw.mjs, after a build. Needs Python 3, whose random module made the draw.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { transformSync } from 'esbuild';
import { agrees, planMistakes } from '../../lib/index.js';
import { instrument, Switch } from '../../lib/plant.js';
import { kidneyEgfr, seaDepth, windChill } from '../../data/printed.ts';
import { ARMS, correct } from './files.mjs';

const table = (printed) =>
  printed.map((p) => ({
    inputs: Object.values(p.inputs),
    ok: (v) => (p.expected === 'refuses' ? Number.isNaN(v) : agrees(p, v)),
  }));
/** One printed answer, and the range that RULE-2.md accepts. */
const example = (inputs, low, high) => [{ inputs, ok: (v) => v >= low && v <= high }];
const PRINTED = {
  'wind-chill': table(windChill),
  'sea-depth': table(seaDepth),
  'kidney-egfr': table(kidneyEgfr),
  'minnesota-peak-flow': example([2.216, 133.265], 1058.0349, 1060.474),
  'wisconsin-peak-flow': example([35.1, 2.49, 20.97], 582.103, 595.663),
  'new-mexico-mean-flow': example([250, 6800, 22.5], 4.015, 4.025),
};

/** The places where at least one mistake is noticed by a printed answer, each with those mistakes. */
function eligible(formula) {
  const { code, sites } = instrument(readFileSync(correct(formula), 'utf8'), `${formula}.ts`);
  const js = transformSync(code, { loader: 'ts', format: 'cjs' }).code;
  const load = (ka) => {
    const module = { exports: {} };
    new Function('$ka', 'module', 'exports', js)(ka, module, module.exports);
    return Object.values(module.exports)[0];
  };
  const places = new Map();
  for (const m of planMistakes(sites)) {
    const f = load(new Switch(sites.length, m.site, m.to));
    if (PRINTED[formula].every((p) => p.ok(f(...p.inputs)))) continue;
    if (!places.has(m.site)) places.set(m.site, []);
    places.get(m.site).push([formula, m.line, m.kind, m.was, m.now]);
  }
  return [...places.values()];
}

const DRAW = `
import json, random, sys
out = []
for arm in json.load(sys.stdin):
    rng = random.Random(20261224)
    for places in arm:
        for i in sorted(rng.sample(range(len(places)), 8)):
            out.append(rng.choice(places[i]))
print(json.dumps(out))`;
const input = JSON.stringify(ARMS.map((a) => a.formulas.map(eligible)));
const python = spawnSync('python3', ['-c', DRAW], { input, encoding: 'utf8' });
if (python.status !== 0) throw new Error(python.stderr || 'Python 3 was not found.');
const again = JSON.parse(python.stdout);
const kept = ARMS.flatMap((a) => a.cases).map((c) => [c.formula, c.line, c.operator, c.was, c.now]);
// The first draw wrote 2.2512e-4 as 0.00022512. The mistake is the same: the same number in the same place.
const equal = (a, b) => a.every((x, i) => x === b[i] || (i === 4 && Number(x) === Number(b[i])));
const same = kept.filter((c, i) => equal(c, again[i])).length;
console.log(`${same} of ${kept.length} cases are drawn again.`);
kept.forEach((c, i) => {
  if (!equal(c, again[i])) console.log(`DIFFERS kept ${c}, drawn ${again[i]}`);
});
process.exitCode = same === kept.length ? 0 : 1;
