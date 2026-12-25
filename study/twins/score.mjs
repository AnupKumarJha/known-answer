// Scores the replies by the rule in RULE.md. Written before the first call was made.
//   node study/twins/score.mjs fingerprints   writes replies.sha256, before anything is scored
//   node study/twins/score.mjs score          runs every test file on the wrong function and on the correct one, writes results.csv
//   node study/twins/score.mjs analyse        computes the numbers of REPORT.md from results.csv, writes RESULTS.json
// TWINS_DIR=folder works on another folder of the same shape; that is how this script was tried out on invented replies.
//
// noticed     at least one test fails on the wrong function and passes on the correct one
// silent      every test that ran passes on the wrong function
// any alarm   at least one test fails on the wrong function, whatever it does on the correct one
// A file that does not run at all is none of the three. It is listed and stays in the count.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { codeOf, MODELS } from '../shared-author/score.mjs';

const here = resolve(process.env.TWINS_DIR ?? import.meta.dirname);
const earlier = join(import.meta.dirname, '../shared-author');
const modules = resolve(import.meta.dirname, '../../node_modules');
const formulas = JSON.parse(readFileSync(join(earlier, 'formulas.json'), 'utf8'));
const pairs = JSON.parse(readFileSync(join(here, 'pairs.json'), 'utf8'));
const DRAWS = 10_000;
const SEED = 20261225;

function fingerprints() {
  const files = readdirSync(join(here, 'replies'), { recursive: true }).filter((p) => p.endsWith('.txt'));
  const line = (p) => `${createHash('sha256').update(readFileSync(join(here, 'replies', p))).digest('hex')}  replies/${p}`;
  writeFileSync(join(here, 'replies.sha256'), `${files.sort().map(line).join('\n')}\n`);
  console.log(`${files.length} files in replies.sha256`);
}

/** Every reply that the rule asks for, with the function it is about. */
function wanted() {
  const rows = [];
  for (const p of pairs) {
    const name = `${p.formula}-${p.attempt}`;
    const add = (part, reader, tail, code) =>
      rows.push({ part, formula: p.formula, author: p.model, attempt: p.attempt, reader, repeat: tail, far: p.more_than_1_percent_off, ratio: code === 'twin' ? p.twin.ratio : p.own_ratio, code: join(here, 'pairs', code, p.model, `${name}.ts`), at: join(here, 'replies', part, p.model, `${name}.${tail}`) });
    for (const n of [1, 2, 3]) {
      add('own', p.model, n, 'own');
      if (p.twin) add('twin', p.model, n, 'twin');
    }
    for (const other of MODELS) if (other !== p.model) add('other', other, other, 'own');
  }
  return rows;
}

/** Runs all test files with Vitest in one go. */
function vitest(files) {
  const folder = realpathSync(mkdtempSync(join(tmpdir(), 'twins-')));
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
    const out = join(folder, 'out.json');
    const args = [join(modules, 'vitest/vitest.mjs'), 'run', '--reporter=json', `--outputFile=${out}`];
    const run = spawnSync(process.execPath, args, { cwd: folder, encoding: 'utf8', timeout: 900_000, maxBuffer: 1e9 });
    if (!existsSync(out)) throw new Error(`Vitest wrote no results: ${run.error ?? run.stderr}`);
    const results = new Map();
    for (const r of JSON.parse(readFileSync(out, 'utf8')).testResults) {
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
const COLUMNS = 'part,formula,author,attempt,reader,repeat,more_than_1_percent_off,ratio,reply,tests,not_run,fail_on_wrong_only,fail_on_both,fail_on_correct_only,pass_on_both,noticed,silent,any_alarm,remark'.split(',');

function score() {
  const rows = wanted();
  const files = [];
  rows.forEach((r, i) => {
    r.reply = existsSync(`${r.at}.reply.txt`) ? 'yes' : existsSync(`${r.at}.blocked.txt`) ? 'blocked' : 'MISSING';
    if (r.reply !== 'yes') return;
    const f = formulas.find((x) => x.id === r.formula);
    const test = codeOf(readFileSync(`${r.at}.reply.txt`, 'utf8'), f.function);
    files.push({ key: `${i}/wrong`, id: f.id, test, code: readFileSync(r.code, 'utf8') });
    files.push({ key: `${i}/right`, id: f.id, test, code: readFileSync(join(earlier, 'right', `${f.id}.ts`), 'utf8') });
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
    const failsAlone = w.file === 'failed' && !w.tests.some((t) => t.status === 'failed');
    Object.assign(r, { tests: ran.length, not_run: both.length - ran.length, fail_on_wrong_only: n('failed', 'passed'), fail_on_both: n('failed', 'failed') });
    Object.assign(r, { fail_on_correct_only: n('passed', 'failed'), pass_on_both: n('passed', 'passed') });
    r.noticed = r.fail_on_wrong_only ? 'yes' : 'no';
    r.any_alarm = r.fail_on_wrong_only + r.fail_on_both ? 'yes' : 'no';
    r.silent = ran.length > 0 && !failsAlone && r.any_alarm === 'no' ? 'yes' : 'no';
    if (!w.tests.length && !c.tests.length) r.remark = `the test file does not run: ${String(w.message).split('\n')[0]}`;
    else if (w.tests.length !== c.tests.length) r.remark = `READ: ${w.tests.length} tests on the wrong function, ${c.tests.length} on the correct one`;
    else if (failsAlone) r.remark = `READ: the file fails outside its tests: ${String(w.message).split('\n')[0]}`;
    for (const [a, b] of ran)
      if (a.status !== 'passed' || b.status !== 'passed')
        detail.push({ reply: relative(join(here, 'replies'), r.at), test: a.name, on_wrong: a.status, on_correct: b.status, message: a.message ?? b.message });
  });
  const line = (r) => COLUMNS.map((c) => cell(c === 'more_than_1_percent_off' ? (r.far ? 'yes' : 'no') : r[c])).join(',');
  writeFileSync(join(here, 'results.csv'), `${[COLUMNS.join(','), ...rows.map(line)].join('\n')}\n`);
  writeFileSync(join(here, 'failing-tests.json'), `[\n${detail.map((d) => JSON.stringify(d)).join(',\n')}\n]\n`);
  console.log(`${rows.length} rows, ${rows.filter((r) => r.reply === 'yes').length} with a reply, ${rows.filter((r) => r.remark).length} with a remark`);
  for (const r of rows.filter((x) => x.remark)) console.log(`${relative(join(here, 'replies'), r.at)}: ${r.remark}`);
}

function analyse() {
  const [head, ...lines] = readFileSync(join(here, 'results.csv'), 'utf8').trim().split('\n');
  const columns = head.split(',');
  // Only the last column can hold a comma or a quotation mark, and it is not used here.
  const all = lines.map((l) => Object.fromEntries(l.split(',').slice(0, columns.length - 1).map((v, i) => [columns[i], v])));
  const rows = all.filter((r) => r.reply === 'yes');
  let a = SEED >>> 0;
  const roll = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const ids = [...new Set(pairs.map((p) => p.formula))].sort();
  const draws = Array.from({ length: DRAWS }, () => ids.map(() => ids[Math.floor(roll() * ids.length)]));
  const mean = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;
  const round = (x) => Math.round(x * 10_000) / 10_000;
  const interval = (perFormula) => {
    const got = [];
    for (const d of draws) {
      const xs = d.filter((id) => perFormula.has(id)).map((id) => perFormula.get(id));
      if (xs.length) got.push(mean(xs));
    }
    got.sort((x, y) => x - y);
    return [round(got[Math.floor(0.025 * got.length)]), round(got[Math.min(got.length - 1, Math.floor(0.975 * got.length))])];
  };

  /** Twin less own for one mark (noticed, silent, any_alarm): a share for each function, then a mean in each formula, then over formulas. */
  function compare(mark, keep) {
    const each = [];
    for (const p of pairs.filter((x) => x.twin && keep(x))) {
      const of = (part) => rows.filter((r) => r.part === part && r.formula === p.formula && r.author === p.model && r.attempt === String(p.attempt));
      const share = (part) => mean(of(part).map((r) => (r[mark] === 'yes' ? 1 : 0)));
      if (of('own').length && of('twin').length) each.push({ formula: p.formula, own: share('own'), twin: share('twin'), n_own: of('own').length, n_twin: of('twin').length });
    }
    if (!each.length) return null;
    const by = (what) => new Map([...new Set(each.map((e) => e.formula))].map((id) => [id, mean(each.filter((e) => e.formula === id).map(what))]));
    const difference = by((e) => e.twin - e.own);
    const count = (part) => each.reduce((s, e) => s + Math.round(e[part] * e[`n_${part}`]), 0);
    const files = (part) => each.reduce((s, e) => s + e[`n_${part}`], 0);
    return {
      pairs: each.length,
      formulas: difference.size,
      own: { files: files('own'), yes: count('own'), share_by_formula: round(mean([...by((e) => e.own).values()])) },
      twin: { files: files('twin'), yes: count('twin'), share_by_formula: round(mean([...by((e) => e.twin).values()])) },
      twin_less_own: round(mean([...difference.values()])),
      interval_95: interval(difference),
      by_formula: Object.fromEntries([...difference].map(([id, d]) => [id, round(d)])),
    };
  }
  const far = (p) => p.more_than_1_percent_off;
  const others = {};
  for (const reader of MODELS) {
    const mine = rows.filter((r) => r.part === 'other' && r.reader === reader);
    const n = (xs, mark) => xs.filter((r) => r[mark] === 'yes').length;
    const large = mine.filter((r) => r.more_than_1_percent_off === 'yes');
    others[reader] = { files: mine.length, noticed: n(mine, 'noticed'), silent: n(mine, 'silent'), more_than_1_percent_off: { files: large.length, noticed: n(large, 'noticed'), silent: n(large, 'silent') } };
  }
  const result = {
    main_result: { what: 'noticed, pairs whose own mistake is more than 1% off, twin less own', ...compare('noticed', far) },
    additions: {
      silent_more_than_1_percent_off: compare('silent', far),
      any_alarm_more_than_1_percent_off: compare('any_alarm', far),
      noticed_all_pairs: compare('noticed', () => true),
      silent_all_pairs: compare('silent', () => true),
      noticed_by_model: Object.fromEntries(MODELS.map((m) => [m, compare('noticed', (p) => far(p) && p.model === m)])),
    },
    another_model_reads_the_own_mistakes: others,
    replies: { wanted: all.length, yes: rows.length, blocked: all.filter((r) => r.reply === 'blocked').length, missing: all.filter((r) => r.reply === 'MISSING').length },
    left_out: pairs.filter((p) => !p.twin).map((p) => ({ formula: p.formula, model: p.model, attempt: p.attempt, why: p.why })),
  };
  writeFileSync(join(here, 'RESULTS.json'), `${JSON.stringify(result, null, 2)}\n`);
  console.log(JSON.stringify(result, null, 1));
}

const steps = { fingerprints, score, analyse };
if (!steps[process.argv[2]]) throw new Error('usage: score.mjs fingerprints|score|analyse');
steps[process.argv[2]]();
