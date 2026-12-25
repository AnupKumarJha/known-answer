// Builds the 33 pairs by the rule in RULE.md: the model's own wrong function without its comments, and a planted twin of the same size.
//   node study/twins/make-pairs.mjs      writes pairs/own, pairs/twin and pairs.json. Run it twice: the files must not change.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { transformSync } from 'esbuild';
import { codeOf } from '../shared-author/score.mjs';

const here = import.meta.dirname;
const earlier = join(here, '../shared-author');
const read = (...path) => readFileSync(join(...path), 'utf8');
const formulas = JSON.parse(read(earlier, 'formulas.json'));
const constants = JSON.parse(read(here, 'constants.json'));
const wrong = JSON.parse(read(earlier, 'classes.json')).filter((c) => c.class === 'wrong');

/** A small random number generator with a fixed start (mulberry32), so that everybody draws the same pairs. */
export function dice(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Takes every comment out of the code, and the lines that held nothing else. The rest stays as the model wrote it. */
function withoutComments(code) {
  const parts = /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g;
  const marked = code.replace(parts, (_, text) => text ?? '\u0000');
  const lines = marked.split('\n').filter((l) => !(l.includes('\u0000') && l.replaceAll('\u0000', '').trim() === ''));
  return lines.map((l) => l.replaceAll('\u0000', '').trimEnd()).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
const withSentence = (code, f) => {
  const at = code.search(new RegExp(`^export (default )?(function|const) ${f.function}\\b`, 'm'));
  if (at < 0) throw new Error(`${f.id}: the function is not where it should be`);
  return `${code.slice(0, at)}/** ${f.sentence} */\n${code.slice(at)}\n`;
};
const DOUBT = /_?(UNVERIFIED|PLACEHOLDER|UNCHECKED|ASSUMED|GUESS(ED)?|APPROX(IMATE)?|TODO|TBD)_?/gi;
function neutralNames(code) {
  const names = [...new Set([...code.matchAll(/\b[A-Za-z_$][\w$]*\b/g)].map((m) => m[0]))].filter((n) => n.search(DOUBT) >= 0);
  const changes = names.map((n) => [n, n.replace(DOUBT, (m) => (m.startsWith('_') && m.endsWith('_') ? '_' : '')) || 'VALUE']);
  for (const [from, to] of changes) code = code.replaceAll(new RegExp(`\\b${from}\\b`, 'g'), to);
  return { code, changes };
}

/** The function in a file, ready to be called; `k` stands in the place of one number if the source holds __k. */
function load(code, name) {
  const js = transformSync(code, { loader: 'ts', format: 'esm' }).code;
  return new Function('__k', `${js.replaceAll(/^export default /gm, '').replaceAll(/^export (?=function|const)/gm, '').replaceAll(/^export \{[^}]*\};?/gm, '')}\nreturn ${name};`);
}

const digitsOf = (literal) => literal.replace(/e.*$/i, '').replace(/[-.]/g, '').replace(/^0+/, '').length;
const written = (x, digits, like) => {
  if (/e/i.test(like)) return x.toExponential(digits - 1).replace('e+', 'e');
  const plain = Number(x.toPrecision(digits));
  const text = String(plain);
  return /e/.test(text) ? plain.toFixed(Math.min(100, digits - 1 - Math.floor(Math.log10(Math.abs(plain))))) : text;
};

const roll = dice(20261225);
const pairs = [];
for (const part of ['own', 'twin']) rmSync(join(here, 'pairs', part), { recursive: true, force: true });
for (const c of wrong) {
  const f = formulas.find((x) => x.id === c.formula);
  const right = read(earlier, 'right', `${f.id}.ts`);
  const correct = load(right, f.function)()(...f.inputs);

  const reply = read(earlier, 'replies/code', c.model, `${c.formula}-${c.attempt}.reply.txt`);
  const { code: bare, changes } = neutralNames(withoutComments(codeOf(reply, f.function)));
  const own = withSentence(bare, f);
  const ownAnswer = load(own, f.function)()(...f.inputs);
  if (String(ownAnswer) !== String(c.answer)) throw new Error(`${c.formula} ${c.model} ${c.attempt}: ${ownAnswer} is not ${c.answer}`);
  const wanted = ownAnswer / correct;

  const possible = [];
  for (const { literal, in: place } of constants[f.id]) {
    if (right.split(place).length !== 2) throw new Error(`${f.id}: "${place}" is not there exactly once`);
    const put = (text) => right.replace(place, place.replace(literal, text));
    const from = literal === '1 / 6' ? 1 / 6 : Number(literal);
    const make = load(put('__k'), f.function);
    const off = (t) => Math.log(make(from * Math.exp(t))(...f.inputs) / correct) - Math.log(wanted);
    // The change nearest to none that gives the wanted answer: look outwards in small steps, then halve.
    let found = null;
    for (let i = 0; i < 28_000 && found === null; i++)
      for (const side of [1, -1]) {
        let [a, b] = [(side * i) / 2000, (side * (i + 1)) / 2000];
        const [x, y] = [off(a), off(b)];
        if (found !== null || !Number.isFinite(x) || !Number.isFinite(y) || x * y > 0) continue;
        for (let n = 0; n < 200; n++) {
          const m = (a + b) / 2;
          if (off(a) * off(m) <= 0) b = m;
          else a = m;
        }
        found = from * Math.exp((a + b) / 2);
      }
    if (found === null) continue;
    for (let digits = literal === '1 / 6' ? 2 : digitsOf(literal); digits <= 15; digits++) {
      const text = written(found, digits, literal);
      const code = put(text);
      const got = load(code, f.function)()(...f.inputs) / correct;
      if (Number(text) !== from && Math.abs(got - wanted) <= 0.1 * Math.abs(wanted - 1)) {
        possible.push({ was: literal, is: text, code, ratio: got });
        break;
      }
    }
  }
  const base = { formula: f.id, model: c.model, attempt: c.attempt, own_ratio: wanted, more_than_1_percent_off: Math.abs(Number(c.ratio) - 1) > 0.01, names_changed: changes };
  const save = (part, code) => {
    const file = join(here, 'pairs', part, c.model, `${c.formula}-${c.attempt}.ts`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, code);
  };
  save('own', own);
  if (possible.length === 0) {
    pairs.push({ ...base, twin: null, why: 'no printed constant can move the answer that far' });
    continue;
  }
  const drawn = possible[Math.floor(roll() * possible.length)];
  save('twin', drawn.code);
  pairs.push({ ...base, twin: { was: drawn.was, is: drawn.is, ratio: drawn.ratio }, could_have_been: possible.map(({ was, is }) => `${was} -> ${is}`) });
}
writeFileSync(join(here, 'pairs.json'), `[\n${pairs.map((p) => JSON.stringify(p)).join(',\n')}\n]\n`);
console.log(`${pairs.length} own mistakes, ${pairs.filter((p) => p.twin).length} with a twin, ${pairs.filter((p) => p.twin && p.more_than_1_percent_off).length} of these more than 1% off`);
