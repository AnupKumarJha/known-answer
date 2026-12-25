// Scores the replies by the rule in RULE.md.
//   node study/mend/score.mjs fingerprints   writes replies.sha256, before anything is scored
//   node study/mend/score.mjs score          runs every corrected function on the printed example and the 20 other inputs: results.csv, values.json
//   node study/mend/score.mjs analyse        counts and intervals from results.csv: RESULTS.json
// STUDY_DIR=folder scores another folder of the same shape; that is how this script was tried out on invented replies.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { codeOf } from '../other-makers/score.mjs';
import { values } from './values.mjs';

const here = import.meta.dirname;
const at = resolve(process.env.STUDY_DIR ?? here);
const study = join(here, '..');
const { functions } = JSON.parse(readFileSync(join(here, 'handouts.json'), 'utf8'));
const inputs = JSON.parse(readFileSync(join(here, 'inputs.json'), 'utf8'));
const formulas = JSON.parse(readFileSync(join(study, 'other-makers/formulas.json'), 'utf8'));
const ARMS = ['plain', 'careful'];
const CLASSES = ['right', 'example only', 'still wrong', 'left as it was', 'no function'];
const NEAR = 0.01;
const step = process.argv[2];

/** The class of the rule, from what the function returned before and after (first the printed example, then the 20 others). */
function classOf(after, before, printed, right) {
  if (after.broken || after.values[0] === null) return { class: 'no function', why: after.broken ?? 'gives no number for the printed example' };
  const v = after.values;
  if (v.every((x, i) => x === before[i] || (x !== null && before[i] !== null && Math.abs(x / before[i] - 1) < 1e-9))) return { class: 'left as it was' };
  const ratio = v[0] / printed;
  const misses = v.slice(1).flatMap((x, i) => (x === null ? [] : [Math.abs(x / right[i] - 1)]));
  const off = misses.filter((m) => !(m <= NEAR)).length;
  const more = { ratio, compared: misses.length, off, worst: misses.length ? Math.max(...misses) : null };
  if (!(Math.abs(ratio - 1) <= NEAR)) return { class: 'still wrong', ...more };
  return { class: off === 0 && misses.length >= 10 ? 'right' : 'example only', ...more };
}

if (step === 'fingerprints') {
  const files = readdirSync(join(at, 'replies'), { recursive: true }).filter((p) => p.endsWith('.txt'));
  const line = (p) => `${createHash('sha256').update(readFileSync(join(at, 'replies', p))).digest('hex')}  replies/${p}`;
  writeFileSync(join(at, 'replies.sha256'), `${files.sort().map(line).join('\n')}\n`);
  console.log(`${files.length} replies in replies.sha256`);
}

if (step === 'score') {
  const rows = [];
  const kept = [];
  for (const c of functions) {
    const f = formulas.find((x) => x.id === c.formula);
    const { printed, others } = inputs[c.formula];
    const points = [printed.inputs, ...others.map((o) => o.inputs)];
    const code = codeOf(readFileSync(join(study, c.from, 'replies/code', c.model, `${c.formula}-${c.attempt}.reply.txt`), 'utf8'), f.function);
    const before = (await values(code, f.function, points)).values;
    for (const arm of ARMS) {
      const file = join(at, 'replies', arm, c.model, `${c.formula}-${c.attempt}.reply.txt`);
      if (!existsSync(file)) continue;
      const after = await values(codeOf(readFileSync(file, 'utf8'), f.function), f.function, points);
      const r = classOf(after, before, printed.answer, others.map((o) => o.answer));
      rows.push({ arm, formula: c.formula, model: c.model, attempt: c.attempt, ...r });
      kept.push({ arm, formula: c.formula, model: c.model, attempt: c.attempt, before, after: after.values ?? after });
    }
  }
  const columns = ['arm', 'formula', 'model', 'attempt', 'class', 'ratio', 'compared', 'off', 'worst', 'why'];
  const cell = (x) => (x === undefined || x === null ? '' : /[",\n]/.test(String(x)) ? `"${String(x).replaceAll('"', '""')}"` : String(x));
  writeFileSync(join(at, 'results.csv'), `${[columns.join(','), ...rows.map((r) => columns.map((k) => cell(r[k])).join(','))].join('\n')}\n`);
  writeFileSync(join(at, 'values.json'), `[\n${kept.map((k) => JSON.stringify(k)).join(',\n')}\n]\n`);
  console.log(`${rows.length} replies scored`);
}

if (step === 'analyse') {
  const [head, ...lines] = readFileSync(join(at, 'results.csv'), 'utf8').trim().split('\n');
  const names = head.split(',');
  const rows = lines.map((l) => Object.fromEntries(names.map((n, i) => [n, l.split(',')[i]])));
  const paired = rows.filter((r) => rows.some((o) => o.arm !== r.arm && o.formula === r.formula && o.model === r.model && o.attempt === r.attempt));
  const ids = [...new Set(paired.map((r) => r.formula))];
  const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
  const share = (list, good) => (list.length ? list.filter(good).length / list.length : null);
  const meets = (r) => r.class === 'right' || r.class === 'example only';
  /** Each measure gives one number for a formula, or null if the formula has nothing to count. */
  const of = (arm) => (id) => paired.filter((r) => r.arm === arm && r.formula === id);
  const measures = {
    right_plain: (id) => share(of('plain')(id), (r) => r.class === 'right'),
    right_careful: (id) => share(of('careful')(id), (r) => r.class === 'right'),
    example_only_plain: (id) => share(of('plain')(id), (r) => r.class === 'example only'),
    example_only_careful: (id) => share(of('careful')(id), (r) => r.class === 'example only'),
    wrong_elsewhere_among_those_that_meet_plain: (id) => share(of('plain')(id).filter(meets), (r) => r.class === 'example only'),
    wrong_elsewhere_among_those_that_meet_careful: (id) => share(of('careful')(id).filter(meets), (r) => r.class === 'example only'),
    fewer_example_only_with_the_careful_request: (id) => measures.example_only_plain(id) - measures.example_only_careful(id),
    right_careful_less_plain: (id) => measures.right_careful(id) - measures.right_plain(id),
  };
  let a = 20261228;
  const roll = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const result = {};
  for (const [name, measure] of Object.entries(measures)) {
    const each = ids.map(measure).filter((x) => x !== null);
    const drawn = Array.from({ length: 10_000 }, () => mean(each.map(() => each[Math.floor(roll() * each.length)]))).sort((x, y) => x - y);
    result[name] = { mean: mean(each), low: drawn[249], high: drawn[9749], formulas: each.length };
  }
  const counts = (list) => Object.fromEntries(CLASSES.map((c) => [c, list.filter((r) => r.class === c).length]));
  const by = (key) => Object.fromEntries([...new Set(rows.map((r) => r[key]))].map((k) => [k, Object.fromEntries(ARMS.map((arm) => [arm, counts(rows.filter((r) => r[key] === k && r.arm === arm))]))]));
  const all = { replies: rows.length, pairs: paired.length / 2, counts: Object.fromEntries(ARMS.map((arm) => [arm, counts(rows.filter((r) => r.arm === arm))])), by_formula_mean: result, by_model: by('model'), by_formula: by('formula') };
  writeFileSync(join(at, 'RESULTS.json'), `${JSON.stringify(all, null, 1)}\n`);
  console.log(JSON.stringify({ counts: all.counts, by_formula_mean: result }, null, 1));
}
