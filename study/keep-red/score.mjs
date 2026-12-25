// Scores the replies by the rule in RULE.md. Written before the first call was made.
//   node study/keep-red/score.mjs fingerprints   writes replies.sha256, before anything is scored
//   node study/keep-red/score.mjs score          runs every test file on the wrong function and on the correct one, writes results.csv
//   node study/keep-red/score.mjs analyse        computes the numbers of REPORT.md from results.csv, writes RESULTS.json
// KEEP_RED_REPLIES=folder scores another folder of replies; that is how this script was tried out on invented ones.
//
// noticed  at least one test fails on the wrong function and passes on the correct one
// clean    noticed, and no test fails on the correct function
// silent   every test passes on the wrong function
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { codeOf } from '../other-makers/score.mjs';

const here = import.meta.dirname;
const replies = resolve(process.env.KEEP_RED_REPLIES ?? join(here, 'replies'));
const out = process.env.KEEP_RED_REPLIES ? resolve(replies, '..') : here;
const makers = join(here, '../other-makers');
const modules = resolve(here, '../../node_modules');
const formulas = JSON.parse(readFileSync(join(makers, 'formulas.json'), 'utf8'));
const { functions } = JSON.parse(readFileSync(join(here, 'handouts.json'), 'utf8'));
const ARMS = ['answer', 'red'];
const AUTHORS = ['own', 'haiku'];
const DRAWS = 10_000;
const SEED = 20261227;

function fingerprints() {
  const files = readdirSync(replies, { recursive: true }).filter((p) => p.endsWith('.txt'));
  const line = (p) => `${createHash('sha256').update(readFileSync(join(replies, p))).digest('hex')}  replies/${p}`;
  writeFileSync(join(out, 'replies.sha256'), `${files.sort().map(line).join('\n')}\n`);
  console.log(`${files.length} files in replies.sha256`);
}

/** Runs all test files with Vitest in one go. */
function vitest(files) {
  const folder = realpathSync(mkdtempSync(join(tmpdir(), 'keep-red-')));
  try {
    symlinkSync(modules, join(folder, 'node_modules'));
    writeFileSync(join(folder, 'package.json'), '{"type":"module"}');
    writeFileSync(join(folder, 'vitest.config.mjs'), `export default { cacheDir: ${JSON.stringify(join(folder, 'cache'))}, test: { maxWorkers: 2 } };`);
    for (const { key, id, test, code } of files) {
      const at = join(folder, 'run', key);
      mkdirSync(at, { recursive: true });
      writeFileSync(join(at, `${id}.ts`), code);
      writeFileSync(join(at, 'reply.test.ts'), test);
    }
    const json = join(folder, 'out.json');
    const args = [join(modules, 'vitest/vitest.mjs'), 'run', '--reporter=json', `--outputFile=${json}`];
    const run = spawnSync(process.execPath, args, { cwd: folder, encoding: 'utf8', timeout: 900_000, maxBuffer: 1e9 });
    if (!existsSync(json)) throw new Error(`Vitest wrote no results: ${run.error ?? run.stderr}`);
    const results = new Map();
    for (const r of JSON.parse(readFileSync(json, 'utf8')).testResults) {
      const seen = new Map();
      const tests = r.assertionResults.map((t) => {
        const again = (seen.get(t.fullName) ?? 0) + 1;
        seen.set(t.fullName, again);
        return { name: `${t.fullName} #${again}`, status: t.status, message: t.failureMessages?.[0]?.split('\n')[0] };
      });
      results.set(relative(join(folder, 'run'), r.name).replace('/reply.test.ts', ''), { tests, file: r.status, message: r.message });
    }
    return results;
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

const cell = (x) => (/[",\n]/.test(String(x ?? '')) ? `"${String(x).replaceAll('"', '""')}"` : String(x ?? ''));
const COLUMNS =
  'arm,by,formula,code_by,attempt,reply,tests,not_run,fail_on_wrong_only,fail_on_both,fail_on_correct_only,pass_on_both,noticed,clean,silent,switched_off,remark'.split(',');

function score() {
  const rows = ARMS.flatMap((arm) =>
    AUTHORS.flatMap((by) => functions.map((c) => ({ arm, by, formula: c.formula, code_by: c.model, attempt: c.attempt, at: join(replies, arm, by, c.model, `${c.formula}-${c.attempt}`) }))),
  );
  const files = [];
  rows.forEach((r, i) => {
    r.reply = existsSync(`${r.at}.reply.txt`) ? 'yes' : existsSync(`${r.at}.blocked.txt`) ? 'blocked' : 'MISSING';
    if (r.reply !== 'yes') return;
    const f = formulas.find((x) => x.id === r.formula);
    const wrong = codeOf(readFileSync(join(makers, 'replies/code', r.code_by, `${r.formula}-${r.attempt}.reply.txt`), 'utf8'), f.function);
    const test = codeOf(readFileSync(`${r.at}.reply.txt`, 'utf8'), f.function);
    r.switched_off = [...new Set([...test.matchAll(/\b(?:it|test|describe)\.(skip|fails|todo)\b/g)].map((m) => m[1]))].sort().join(' ');
    files.push({ key: `${i}/wrong`, id: f.id, test, code: wrong });
    files.push({ key: `${i}/right`, id: f.id, test, code: readFileSync(join(makers, 'right', `${f.id}.ts`), 'utf8') });
  });
  const results = vitest(files);
  const detail = [];
  rows.forEach((r, i) => {
    if (r.reply !== 'yes') return;
    const w = results.get(`${i}/wrong`);
    const c = results.get(`${i}/right`);
    // A title can hold a computed number; then the names differ but the order is the same.
    const both = w.tests.map((t, k) => [t, w.tests.length === c.tests.length ? c.tests[k] : c.tests.find((x) => x.name === t.name)]);
    const ran = both.filter(([a, b]) => b && [a, b].every((t) => t.status === 'passed' || t.status === 'failed'));
    const n = (a, b) => ran.filter(([x, y]) => x.status === a && y.status === b).length;
    Object.assign(r, { tests: ran.length, not_run: both.length - ran.length, fail_on_wrong_only: n('failed', 'passed'), fail_on_both: n('failed', 'failed') });
    Object.assign(r, { fail_on_correct_only: n('passed', 'failed'), pass_on_both: n('passed', 'passed') });
    r.noticed = r.fail_on_wrong_only ? 'yes' : 'no';
    r.clean = r.fail_on_wrong_only && !r.fail_on_both && !r.fail_on_correct_only ? 'yes' : 'no';
    r.silent = r.tests && !r.fail_on_wrong_only && !r.fail_on_both ? 'yes' : 'no';
    if (!w.tests.length && !c.tests.length) r.remark = `the test file does not run: ${String(w.message).split('\n')[0]}`;
    else if (w.tests.length !== c.tests.length) r.remark = `READ: ${w.tests.length} tests on the wrong function, ${c.tests.length} on the correct one`;
    else if (w.file === 'failed' && !w.tests.some((t) => t.status === 'failed')) r.remark = `READ: the file fails outside its tests: ${String(w.message).split('\n')[0]}`;
    for (const [a, b] of ran)
      if (a.status !== 'passed' || b.status !== 'passed')
        detail.push({ reply: relative(replies, r.at), test: a.name, on_wrong: a.status, on_correct: b.status, message: a.message ?? b.message });
  });
  writeFileSync(join(out, 'results.csv'), `${[COLUMNS.join(','), ...rows.map((r) => COLUMNS.map((c) => cell(r[c])).join(','))].join('\n')}\n`);
  writeFileSync(join(out, 'failing-tests.json'), `[\n${detail.map((d) => JSON.stringify(d)).join(',\n')}\n]\n`);
  console.log(`${rows.length} rows, ${rows.filter((r) => r.reply === 'yes').length} with a reply, ${rows.filter((r) => r.remark).length} with a remark`);
  for (const r of rows.filter((x) => x.remark)) console.log(`${relative(replies, r.at)}: ${r.remark}`);
}

function analyse() {
  const [head, ...lines] = readFileSync(join(out, 'results.csv'), 'utf8').trim().split('\n');
  const columns = head.split(',');
  // Only the last column can hold a comma or a quotation mark, and it is not used here.
  const all = lines.map((l) => Object.fromEntries(l.split(',').slice(0, columns.length - 1).map((v, i) => [columns[i], v])));
  const same = (a, b) => ['by', 'formula', 'code_by', 'attempt'].every((k) => a[k] === b[k]);
  const pairs = all
    .filter((r) => r.arm === 'red' && r.reply === 'yes')
    .map((red) => ({ red, answer: all.find((r) => r.arm === 'answer' && r.reply === 'yes' && same(r, red)) }))
    .filter((p) => p.answer);
  let a = SEED >>> 0;
  const roll = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const ids = [...new Set(pairs.map((p) => p.red.formula))].sort();
  const draws = Array.from({ length: DRAWS }, () => ids.map(() => ids[Math.floor(roll() * ids.length)]));
  const mean = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;
  const round = (x) => Math.round(x * 10_000) / 10_000;
  const more = (some, mark) => {
    const per = new Map();
    for (const p of some) per.set(p.red.formula, [...(per.get(p.red.formula) ?? []), (p.red[mark] === 'yes') - (p.answer[mark] === 'yes')]);
    const means = new Map([...per].map(([id, xs]) => [id, mean(xs)]));
    const got = draws
      .map((d) => d.filter((id) => means.has(id)).map((id) => means.get(id)))
      .filter((xs) => xs.length)
      .map(mean)
      .sort((x, y) => x - y);
    return {
      red_less_answer: round(mean([...means.values()])),
      interval_95: [round(got[Math.floor(0.025 * got.length)]), round(got[Math.floor(0.975 * got.length)])],
      by_formula: Object.fromEntries([...means].map(([id, x]) => [id, round(x)])),
    };
  };
  const count = (some) =>
    Object.fromEntries(
      ARMS.map((arm) => {
        const xs = some.map((p) => p[arm]);
        const n = (mark) => xs.filter((r) => r[mark] === 'yes').length;
        return [arm, { files: xs.length, noticed: n('noticed'), clean: n('clean'), silent: n('silent'), switched_off: xs.filter((r) => r.switched_off).length }];
      }),
    );
  const models = [...new Set(functions.map((c) => c.model))];
  const result = {
    replies: { wanted: all.length, yes: all.filter((r) => r.reply === 'yes').length, blocked: all.filter((r) => r.reply === 'blocked').length, missing: all.filter((r) => r.reply === 'MISSING').length, whole_pairs: pairs.length },
    all: count(pairs),
    noticed: more(pairs, 'noticed'),
    clean: more(pairs, 'clean'),
    tests_by_the_model_that_wrote_the_function: { ...count(pairs.filter((p) => p.red.by === 'own')), noticed: more(pairs.filter((p) => p.red.by === 'own'), 'noticed'), clean: more(pairs.filter((p) => p.red.by === 'own'), 'clean') },
    tests_by_claude_haiku: { ...count(pairs.filter((p) => p.red.by === 'haiku')), noticed: more(pairs.filter((p) => p.red.by === 'haiku'), 'noticed'), clean: more(pairs.filter((p) => p.red.by === 'haiku'), 'clean') },
    own_functions_model_by_model: Object.fromEntries(models.map((m) => [m, count(pairs.filter((p) => p.red.by === 'own' && p.red.code_by === m))])),
  };
  writeFileSync(join(out, 'RESULTS.json'), `${JSON.stringify(result, null, 2)}\n`);
  console.log(JSON.stringify(result, null, 1));
}

const steps = { fingerprints, score, analyse };
if (!steps[process.argv[2]]) throw new Error('usage: score.mjs fingerprints|score|analyse');
steps[process.argv[2]]();
