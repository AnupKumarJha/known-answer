// What the printed answer notices when no model stands in between: every function runs once with the document's arguments, and its result
// is compared with the accepted range that was sealed before the first model was asked. Looked at after the scores were known.
//   node study/open-book/printed-answer-alone.mjs
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const study = join(import.meta.dirname, '..');
const formulas = JSON.parse(readFileSync(join(study, 'shared-author/formulas.json'), 'utf8'));
const pairs = JSON.parse(readFileSync(join(study, 'twins/pairs.json'), 'utf8')).filter((p) => p.twin && p.more_than_1_percent_off);
const count = { own: 0, twin: 0, right: 0 };
const outside = async (file, f) => {
  const value = (await import(file))[f.function](...f.inputs);
  return { value, out: !(value >= f.accepted.low && value <= f.accepted.high) };
};
const used = new Set();
for (const p of pairs) {
  const f = formulas.find((x) => x.id === p.formula);
  used.add(f);
  for (const part of ['own', 'twin']) {
    const { value, out } = await outside(join(study, `twins/pairs/${part}/${p.model}/${p.formula}-${p.attempt}.ts`), f);
    count[part] += out;
    console.log(out ? 'outside' : 'INSIDE ', part.padEnd(4), p.model.padEnd(18), `${p.formula}-${p.attempt}`.padEnd(36), value, 'printed', f.printed.text);
  }
}
for (const f of used) {
  const here = join(study, `shared-author/right/${f.id}.ts`);
  const { out } = await outside(existsSync(here) ? here : join(study, `other-makers/right/${f.id}.ts`), f);
  count.right += !out;
}
console.log(`outside the accepted range: ${count.own} of ${pairs.length} own mistakes, ${count.twin} of ${pairs.length} twins; inside: ${count.right} of ${used.size} correct functions`);
