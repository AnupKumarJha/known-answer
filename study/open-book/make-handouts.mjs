// Writes handouts.json: for each formula the two texts that may be laid beside the code. Everything comes from the sealed list of formulas in
// study/shared-author/formulas.json, where it was copied from the documents before any model was asked. Nothing is worded by hand here.
//   node study/open-book/make-handouts.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const here = import.meta.dirname;
const formulas = JSON.parse(readFileSync(join(here, '../shared-author/formulas.json'), 'utf8'));
const pairs = JSON.parse(readFileSync(join(here, '../twins/pairs.json'), 'utf8')).filter((p) => p.twin && p.more_than_1_percent_off);
const page = (text) => text.split(/[;,]/)[0].trim();

const handouts = formulas
  .filter((f) => pairs.some((p) => p.formula === f.id))
  .map((f) => {
    const names = [...f.signature.matchAll(/(\w+): number[,)]/g)].map((m) => m[1]);
    if (names.length !== f.inputs.length) throw new Error(`${f.id}: ${names.length} arguments, ${f.inputs.length} inputs`);
    const from = `${f.source.title}, ${f.source.number}`;
    return {
      formula: f.id,
      equation: `The document prints the equation like this (${from}, page ${page(f.source.equation_page)}):\n\n${f.source.equation_as_printed}`,
      answer: `The document prints one worked example (${from}, page ${page(f.source.example_page)}). For these arguments\n\n${names.map((n, i) => `${n} = ${f.inputs[i]}`).join('\n')}\n\nit prints this answer:\n\n${f.printed.text}`,
    };
  });
writeFileSync(join(here, 'handouts.json'), `${JSON.stringify(handouts, null, 1)}\n`);
console.log(`${handouts.length} formulas, ${pairs.length} pairs`);
