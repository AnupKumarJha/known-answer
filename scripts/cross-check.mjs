// Checks the switch against the plainest way of planting a mistake: edit the text of the program and run that.
// Random programs, seeded; every mistake of every program. `node scripts/cross-check.mjs [programs]`, after a build.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Mt19937, numberMistakes, planMistakes } from '../lib/index.js';
import { instrument, Switch } from '../lib/plant.js';

const programs = Number(process.argv[2] ?? 2000);
const random = new Mt19937(20261224);
const one = (items) => items[random.below(items.length)];

/** A decimal number as somebody might type it. */
function number() {
  const digits = (n) => Array.from({ length: n }, () => random.below(10)).join('');
  const whole = random.below(4) === 0 ? '0' : String(1 + random.below(9)) + digits(random.below(4));
  const form = random.below(5);
  if (form === 0) return whole;
  if (form === 1) return one(['3.6', '60', '1000', '273.15', '0.1', '.5', '7.']);
  if (form === 2)
    return `${whole}.${digits(1 + random.below(4))}e${one(['-', '', '+'])}${1 + random.below(4)}`;
  return `${whole}.${digits(1 + random.below(5))}`;
}

/** A sum in random order of working. Powers are always in brackets, so that text and tree cannot disagree. */
function sum(depth) {
  if (depth === 0 || random.below(6) === 0) return one([number, number, () => one(['x', 'y', 'z'])])();
  const part = () => sum(depth - 1);
  switch (random.below(9)) {
    case 0:
      return `(${part()} ${one(['+', '-'])} ${part()}) ${one(['*', '/', '%'])} ${part()}`;
    case 1:
      return `${number()} - (${part()} ${one(['+', '-'])} ${part()})`;
    case 2:
      return `(-(${part()}))`;
    case 3:
      return `Math.${one(['min', 'max'])}(${part()}, ${part()})`;
    case 4:
      return `Math.${one(['abs', 'floor', 'ceil', 'round', 'log', 'log10', 'sin', 'cos', 'atan'])}(${part()})`;
    case 5:
      return `(${part()} ${one(['<', '<=', '>', '>=', '===', '!=='])} ${part()} ? ${part()} : ${part()})`;
    case 6:
      return `(((${part()}) < (${part()})) ${one(['&&', '||'])} ((${part()}) >= (${part()})) ? 1 : 2)`;
    case 7:
      return `((${one(['x', 'y', '2'])}) ** (${number()}))`;
    default:
      return `(${part()}) ${one(['+', '-', '*', '/'])} (${part()})`;
  }
}

/** The text of the program with the mistake typed into it. */
function edited(source, site, mistake) {
  const put = (text, from = site.start, to = site.end) => source.slice(0, from) + text + source.slice(to);
  const whole = () => {
    // The end of the brackets that open after a function's name.
    let depth = 0;
    for (let i = site.end; i < source.length; i++) {
      if (source[i] === '(') depth++;
      if (source[i] === ')' && --depth === 0) return i + 1;
    }
    throw new Error('no closing bracket');
  };
  switch (mistake.kind) {
    case 'sign-lost':
      return put(' ');
    case 'brackets':
      return put(` ${site.text.slice(1, -1)} `);
    case 'abs-lost':
      return put('', site.start - 'Math.'.length);
    case 'cases-swapped':
      return undefined; // handled by turning the question round, below
    case 'angle-unit': {
      const factor = mistake.to === 'to-radians' ? '* (Math.PI / 180)' : '/ (Math.PI / 180)';
      const end = whole();
      return site.place === 'angle-in'
        ? `${source.slice(0, site.end)}((${source.slice(site.end + 1, end - 1)}) ${factor})${source.slice(end)}`
        : `${source.slice(0, site.start - 5)}(Math.${source.slice(site.start, end)} ${factor})${source.slice(end)}`;
    }
    default:
      return put(mistake.now);
  }
}

const compiled = (code) => new Function('$ka', 'x', 'y', 'z', code);
const inputs = [
  [0.5, 12.25, -3],
  [7, 0, 1e3],
  [-2.5, 4, 0.01],
];
let [mistakes, same, answers, noText, disagreements] = [0, 0, 0, 0, 0];
for (let p = 0; p < programs; p++) {
  const source = `const k = ${sum(2)}; return ${sum(3)} + k;`;
  const wrapped = `function f(x, y, z) {${source}}`;
  const offset = wrapped.indexOf(source);
  const { code, sites } = instrument(wrapped, 'f.js');
  const switched = compiled(`${code}\nreturn f(x, y, z);`);
  for (const mistake of [undefined, ...planMistakes(sites)]) {
    const site = mistake && sites[mistake.site];
    const text = mistake ? edited(wrapped, site, mistake) : wrapped;
    if (text === undefined) {
      noText++;
      continue;
    }
    const plain = compiled(`${text}\nreturn f(x, y, z);`);
    mistakes++;
    let ok = true;
    for (const input of inputs) {
      const ka = new Switch(sites.length, mistake?.site, mistake?.to);
      const [a, b] = [switched(ka, ...input), plain(undefined, ...input)];
      answers++;
      if (!Object.is(a, b)) ok = false;
    }
    if (ok) same++;
    else if (disagreements++ < 5)
      console.log(`DIFFERS ${mistake?.key} (offset ${site?.start - offset})\n  ${wrapped}\n  ${text}`);
  }
}
const n = (x) => x.toLocaleString('en-GB');
console.log(
  `TypeScript: ${n(programs)} random programs, ${n(mistakes)} edits of the text (one per program is no edit), ${n(answers)} answers. The switch gave the same answers bit for bit for ${n(same)} of ${n(mistakes)}. ${n(noText)} swapped cases have no one-place edit and were left out.`,
);

const texts = Array.from({ length: 20_000 }, number);
const table = texts.map((t) => [t, numberMistakes(t).map((m) => [m.kind, m.to, m.now])]);
const python = spawnSync(
  process.env.KNOWN_ANSWER_PYTHON || 'python3',
  ['-B', fileURLToPath(new URL('./cross-check.py', import.meta.url)), String(programs)],
  { input: JSON.stringify(table), encoding: 'utf8', maxBuffer: 1 << 28 },
);
process.stdout.write(python.stdout ?? '');
process.stderr.write(python.stderr ?? 'Python was not found, so its half was not checked.\n');
process.exit(disagreements || python.status ? 1 : 0);
