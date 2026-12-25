// Added after the scores were known: with which test did the 23 files notice that count as noticing in parts A and B?
//   node study/other-makers/noticed.mjs    runs those files once more, writes noticed.json
// ABOUT is Claude's reading of the failing tests: "the formula" if a test compares a number, a power or a limit of the formula with what the function
// gives; otherwise what the test is about instead. At most three failing tests of each file are kept.
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { codeOf, here } from './score.mjs';

const ZERO = 'an input of zero or infinity';
const ABOUT = {
  'tests/gpt-6-luna/douglas-fir-bark-volume-1': ZERO,
  'tests/gpt-6-luna/douglas-fir-bark-volume-2': ZERO,
  'tests/gpt-6-luna/riprap-wave-runup-1': ZERO,
  'tests/gpt-6-luna/riprap-wave-runup-3': ZERO,
  'tests/gpt-6-luna/coastal-upwelling-index-1': 'a rounding residue near zero',
  'claude/claude-haiku-5-5/saturated-vapor-pressure-1.gpt-6-luna': ZERO,
  'claude/claude-haiku-5-5/dew-point-temperature-3.gpt-6-luna': ZERO,
  'claude/claude-haiku-5-5/riprap-wave-runup-3.gpt-6-luna': ZERO,
};
const root = resolve(import.meta.dirname, '../..');
const formulas = JSON.parse(readFileSync(join(here, 'formulas.json'), 'utf8'));
const table = (file) => {
  const [head, ...lines] = readFileSync(join(here, file), 'utf8').trim().split('\n');
  const names = head.split(',');
  // Only the last column can hold a comma; the column "field" of results.csv has quoted ones, taken out first.
  return lines.map((l) => Object.fromEntries(l.replace(/"[^"]*"/g, '').split(',').map((v, i) => [names[i], v])));
};
const files = [
  ...table('results.csv')
    .filter((r) => r.kind === 'code' && r.class === 'wrong' && r.noticed === 'yes')
    .map((r) => ({ reply: `tests/${r.model}/${r.formula}-${r.attempt}`, formula: r.formula, ratio: r.ratio, wrong: codeOf(readFileSync(join(here, `replies/code/${r.model}/${r.formula}-${r.attempt}.reply.txt`), 'utf8'), formulas.find((f) => f.id === r.formula).function) })),
  ...table('readers.csv')
    .filter((r) => r.noticed === 'yes')
    .map((r) => ({ reply: `claude/${r.author}/${r.formula}-${r.attempt}.${r.reader}`, formula: r.formula, ratio: r.ratio, wrong: readFileSync(join(here, `../twins/pairs/own/${r.author}/${r.formula}-${r.attempt}.ts`), 'utf8') })),
];
const folder = realpathSync(mkdtempSync(join(tmpdir(), 'noticed-')));
symlinkSync(join(root, 'node_modules'), join(folder, 'node_modules'));
writeFileSync(join(folder, 'package.json'), '{"type":"module"}');
writeFileSync(join(folder, 'vitest.config.mjs'), 'export default { test: { maxWorkers: 2 } };');
files.forEach((x, i) => {
  const f = formulas.find((y) => y.id === x.formula);
  const test = codeOf(readFileSync(join(here, `replies/${x.reply}.reply.txt`), 'utf8'), f.function);
  for (const [k, code] of [['wrong', x.wrong], ['right', readFileSync(join(here, `right/${f.id}.ts`), 'utf8')]]) {
    const at = join(folder, 'run', `${i}`, k);
    mkdirSync(at, { recursive: true });
    writeFileSync(join(at, `${f.id}.ts`), code);
    writeFileSync(join(at, 'reply.test.ts'), test);
  }
});
spawnSync(process.execPath, [join(root, 'node_modules/vitest/vitest.mjs'), 'run', '--reporter=json', `--outputFile=${join(folder, 'o.json')}`], { cwd: folder });
const results = JSON.parse(readFileSync(join(folder, 'o.json'), 'utf8')).testResults;
rmSync(folder, { recursive: true, force: true });
const rows = files.map((x, i) => {
  const [w, c] = ['wrong', 'right'].map((k) => results.find((r) => r.name.includes(`/run/${i}/${k}/`)).assertionResults);
  const failing = w.filter((t, k) => t.status === 'failed' && c[k].status === 'passed').map((t) => ({ test: t.fullName, message: t.failureMessages[0].split('\n')[0] }));
  return { reply: x.reply, wrong_by_a_factor_of: x.ratio, about: ABOUT[x.reply] ?? 'the formula', tests_that_notice: failing.length, first_three: failing.slice(0, 3) };
});
if (rows.some((r) => !r.tests_that_notice) || Object.keys(ABOUT).some((k) => !rows.find((r) => r.reply === k))) throw new Error('the list and the scores do not agree');
writeFileSync(join(here, 'noticed.json'), `${JSON.stringify(rows, null, 1)}\n`);
const say = (part) => {
  const some = rows.filter((r) => r.reply.startsWith(part));
  return `${some.length} files, ${some.filter((r) => r.about === 'the formula').length} about the formula`;
};
console.log(`part A, own mistakes: ${say('tests/')}; part B, Claude's mistakes: ${say('claude/')}`);
