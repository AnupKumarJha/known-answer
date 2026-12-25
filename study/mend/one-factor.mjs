// Counts, before any call, the wrong functions that one constant factor taken from the printed example would put right:
// for these a single printed answer is enough, whoever does the mending.
//   node study/mend/one-factor.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { codeOf } from '../other-makers/score.mjs';
import { values } from './values.mjs';

const here = import.meta.dirname;
const study = join(here, '..');
const { functions } = JSON.parse(readFileSync(join(here, 'handouts.json'), 'utf8'));
const inputs = JSON.parse(readFileSync(join(here, 'inputs.json'), 'utf8'));
const formulas = JSON.parse(readFileSync(join(study, 'other-makers/formulas.json'), 'utf8'));
const rows = [];
for (const c of functions) {
  const f = formulas.find((x) => x.id === c.formula);
  const { printed, others } = inputs[c.formula];
  const code = codeOf(readFileSync(join(study, c.from, 'replies/code', c.model, `${c.formula}-${c.attempt}.reply.txt`), 'utf8'), f.function);
  const v = (await values(code, f.function, [printed.inputs, ...others.map((o) => o.inputs)])).values;
  const factor = printed.answer / v[0];
  const misses = others.map((o, i) => (v[i + 1] === null ? Number.POSITIVE_INFINITY : Math.abs((v[i + 1] * factor) / o.answer - 1)));
  rows.push([c.formula, c.model, c.attempt, factor, Math.max(...misses), misses.every((m) => m <= 0.01) ? 'yes' : 'no']);
}
writeFileSync(join(here, 'one-factor.csv'), `formula,model,attempt,factor,worst_after_the_factor,one_factor_is_enough\n${rows.map((r) => r.join(',')).join('\n')}\n`);
const yes = rows.filter((r) => r[5] === 'yes');
console.log(`${yes.length} of ${rows.length} functions`, Object.fromEntries([...new Set(yes.map((r) => r[0]))].map((id) => [id, `${yes.filter((r) => r[0] === id).length} of ${rows.filter((r) => r[0] === id).length}`])));
