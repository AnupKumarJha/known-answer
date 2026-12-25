// Writes handouts.json (the 80 functions, the worked example of each formula, what each function returns for it, the two requests)
// and inputs.json (20 other inputs for each formula, with the answers of the correct function).
//   node study/mend/make-handouts.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { codeOf } from '../other-makers/score.mjs';
import { values } from './values.mjs';

const here = import.meta.dirname;
const study = join(here, '..');
const read = (...path) => readFileSync(join(study, ...path), 'utf8');
const formulas = JSON.parse(read('other-makers/formulas.json'));
const wrong = (folder) =>
  JSON.parse(read(folder, 'classes.json'))
    .filter((c) => c.class === 'wrong' && Math.abs(Number(c.ratio) - 1) > 0.01)
    .map((c) => ({ from: folder, model: c.model, formula: c.formula, attempt: c.attempt }));
const functions = [...wrong('other-makers'), ...wrong('shared-author')];
const used = formulas.filter((f) => functions.some((c) => c.formula === f.id));

// Ordinary uses around each printed example, chosen by us before any call; inside what the document's equation is meant for.
// 'log' draws evenly on a logarithmic scale, 'even' evenly, 'whole' a whole number.
const ranges = {
  'douglas-fir-bark-volume': [['even', 10, 40], ['even', 50, 200]],
  'douglas-fir-bark-weight': [['even', 10, 40], ['even', 50, 200]],
  'saturated-vapor-pressure': [['even', 40, 110]],
  'dew-point-temperature': [['log', 6, 60]],
  'soil-erodibility-factor': [['even', 20, 68], ['even', 5, 25], ['even', 0.5, 4], ['whole', 1, 4], ['whole', 1, 6]],
  'aerated-liquid-mass-transfer': [['even', 2, 4], ['log', 100, 2000], ['even', 5, 35], ['even', 0.6, 0.95], ['log', 5000, 100000], ['log', 5e-6, 2e-5]],
  'aerated-gas-mass-transfer': [['log', 5e5, 1e7], ['log', 1e-4, 1e-3], ['log', 0.6, 3], ['log', 200, 3000], ['log', 0.04, 0.2], ['log', 30, 200]],
  'carbon-bed-system-pressure-drop': [['even', 1, 4], ['even', 40, 110]],
  'riprap-median-weight': [['even', 2400, 2900], ['even', 0.6, 3], ['even', 2.5, 5]],
  'riprap-wave-runup': [['even', 0.6, 3], ['even', 3, 10], ['even', 2.5, 5]],
  'seasonal-snow-density': [['even', -25, 0], ['even', 1, 8]],
  'coastal-upwelling-index': [['even', 25, 60], ['even', 200, 300], ['even', 8, 40], ['even', 0, 360]],
  'dermal-water-limit': [['log', 1e-8, 1e-5], ['even', 0.5, 1], ['log', 0.002, 0.1], ['even', 0.3, 2], ['even', 0.1, 0.7]],
  'minnesota-peak-flow': [['log', 0.3, 50], ['even', 0, 250]],
  'wisconsin-peak-flow': [['log', 3, 500], ['even', 0, 5], ['even', 0, 40]],
};

function dice(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const roll = dice(20261228);
const draw = ([kind, low, high]) => {
  if (kind === 'whole') return low + Math.floor(roll() * (high - low + 1));
  const x = kind === 'log' ? low * (high / low) ** roll() : low + (high - low) * roll();
  return Number(x.toPrecision(3));
};

const inputs = {};
for (const f of used) {
  const right = read('other-makers/right', `${f.id}.ts`);
  const points = [];
  while (points.length < 20) {
    const point = ranges[f.id].map(draw);
    // The wind of the upwelling index must not blow along the axis where the index is close to zero: a percentage has no meaning there.
    if (f.id === 'coastal-upwelling-index' && Math.abs(Math.cos(((point[3] + 270 - point[1]) * Math.PI) / 180)) < 0.25) continue;
    points.push(point);
  }
  const answers = (await values(right, f.function, [f.inputs, ...points])).values;
  if (Math.abs(answers[0] / f.printed.value - 1) > 0.01 || answers.some((x) => !Number.isFinite(x) || x === 0)) throw new Error(`${f.id}: ${answers}`);
  inputs[f.id] = { ranges: ranges[f.id], printed: { inputs: f.inputs, answer: f.printed.value }, others: points.map((p, i) => ({ inputs: p, answer: answers[i + 1] })) };
}

const page = (text) => text.split(/[;,]/)[0].trim();
const earlier = JSON.parse(read('keep-red/handouts.json')).answers;
const examples = {};
for (const f of used) {
  const names = [...f.signature.matchAll(/(\w+): number[,)]/g)].map((m) => m[1]);
  if (names.length !== f.inputs.length) throw new Error(`${f.id}: ${names.length} arguments, ${f.inputs.length} inputs`);
  const from = `${f.source.title}, ${f.source.number}`;
  examples[f.id] = `The document prints one worked example (${from}, page ${page(f.source.example_page)}). For these arguments\n\n${names.map((n, i) => `${n} = ${f.inputs[i]}`).join('\n')}\n\nit prints this answer:\n\n${f.printed.text}`;
  if (earlier[f.id] && earlier[f.id] !== examples[f.id]) throw new Error(`${f.id}: not the wording of keep-red`);
}
for (const c of functions) {
  const f = formulas.find((x) => x.id === c.formula);
  c.returns = (await values(codeOf(read(c.from, 'replies/code', c.model, `${c.formula}-${c.attempt}.reply.txt`), f.function), f.function, [f.inputs])).values[0];
  if (!(Math.abs(c.returns / f.printed.value - 1) > 0.01)) throw new Error(`${c.model} ${c.formula}-${c.attempt} returns ${c.returns}`);
}
const ask = {
  plain: 'Correct the function. Reply with the contents of the file only.',
  careful: `Correct the function. It must be right for every input, not only for this one. Do not add a factor, change a number or treat these arguments separately only to arrive at the printed answer.
If you cannot tell what is wrong, leave the function as it is and say so in a comment at its top. Reply with the contents of the file only.`,
};
writeFileSync(join(here, 'handouts.json'), `${JSON.stringify({ functions, examples, ask }, null, 1)}\n`);
writeFileSync(join(here, 'inputs.json'), `{\n${Object.entries(inputs).map(([id, x]) => `${JSON.stringify(id)}: {\n "ranges": ${JSON.stringify(x.ranges)},\n "printed": ${JSON.stringify(x.printed)},\n "others": [\n  ${x.others.map((o) => JSON.stringify(o)).join(',\n  ')}\n ]\n}`).join(',\n')}\n}\n`);
const count = {};
for (const f of functions) count[f.model] = (count[f.model] ?? 0) + 1;
console.log(`${functions.length} functions from ${used.length} formulas`, count);
