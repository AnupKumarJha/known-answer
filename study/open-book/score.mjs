// Scores the replies by the rule in RULE.md. Written before the first call was made.
//   node study/open-book/score.mjs fingerprints   writes replies.sha256, before anything is scored
//   node study/open-book/score.mjs score          runs every test file on the wrong function and on the correct one, writes results.csv
//   node study/open-book/score.mjs analyse        computes the numbers of REPORT.md from results.csv, writes RESULTS.json
// OPEN_BOOK_REPLIES=folder scores another folder of replies; that is how this script was tried out on invented ones.
//
// noticed       at least one test fails on the wrong function and passes on the correct one
// false alarm   at least one test fails on the correct function
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { codeOf, MODELS } from '../shared-author/score.mjs';

const here = import.meta.dirname;
const replies = resolve(process.env.OPEN_BOOK_REPLIES ?? join(here, 'replies'));
const out = process.env.OPEN_BOOK_REPLIES ? resolve(replies, '..') : here;
const twins = join(here, '../twins');
const earlier = join(here, '../shared-author');
const modules = resolve(here, '../../node_modules');
const formulas = JSON.parse(readFileSync(join(earlier, 'formulas.json'), 'utf8'));
const pairs = JSON.parse(readFileSync(join(twins, 'pairs.json'), 'utf8')).filter((p) => p.twin && p.more_than_1_percent_off);
const TEXTS = ['equation', 'answer'];
const PARTS = ['own', 'twin'];
const DRAWS = 10_000;
const SEED = 20261226;

function fingerprints() {
  const files = readdirSync(replies, { recursive: true }).filter((p) => p.endsWith('.txt'));
  const line = (p) => `${createHash('sha256').update(readFileSync(join(replies, p))).digest('hex')}  replies/${p}`;
  writeFileSync(join(out, 'replies.sha256'), `${files.sort().map(line).join('\n')}\n`);
  console.log(`${files.length} files in replies.sha256`);
}

/** Every reply that the rule asks for, with the function it is about. */
const wanted = () =>
  TEXTS.flatMap((text) =>
    pairs.flatMap((p) =>
      PARTS.flatMap((part) =>
        [1, 2, 3].map((repeat) => {
          const name = `${p.formula}-${p.attempt}`;
          return { text, part, formula: p.formula, author: p.model, attempt: p.attempt, repeat, code: join(twins, 'pairs', part, p.model, `${name}.ts`), at: join(replies, text, part, p.model, `${name}.${repeat}`) };
        }),
      ),
    ),
  );

/** Runs all test files with Vitest in one go. */
function vitest(files) {
  const folder = realpathSync(mkdtempSync(join(tmpdir(), 'open-book-')));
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
const COLUMNS = 'text,part,formula,author,attempt,repeat,reply,tests,not_run,fail_on_wrong_only,fail_on_both,fail_on_correct_only,pass_on_both,noticed,false_alarm,remark'.split(',');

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
    Object.assign(r, { tests: ran.length, not_run: both.length - ran.length, fail_on_wrong_only: n('failed', 'passed'), fail_on_both: n('failed', 'failed') });
    Object.assign(r, { fail_on_correct_only: n('passed', 'failed'), pass_on_both: n('passed', 'passed') });
    r.noticed = r.fail_on_wrong_only ? 'yes' : 'no';
    r.false_alarm = r.fail_on_both + r.fail_on_correct_only ? 'yes' : 'no';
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

/** Only the last column can hold a comma or a quotation mark, and it is not used here. */
function table(path) {
  const [head, ...lines] = readFileSync(path, 'utf8').trim().split('\n');
  const columns = head.split(',');
  return lines.map((l) => Object.fromEntries(l.split(',').slice(0, columns.length - 1).map((v, i) => [columns[i], v])));
}

function analyse() {
  const all = table(join(out, 'results.csv'));
  const rows = all.filter((r) => r.reply === 'yes');
  const without = table(join(twins, 'results.csv')).filter((r) => r.part !== 'other' && r.more_than_1_percent_off === 'yes');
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
  const about = (p, part) => (r) => r.part === part && r.formula === p.formula && r.author === p.model && r.attempt === String(p.attempt);
  const yes = (xs, mark = 'noticed') => xs.filter((r) => r[mark] === 'yes').length;
  const share = (xs) => yes(xs) / xs.length;

  const one = (text, parts) => {
    const perFormula = new Map(ids.map((id) => [id, []]));
    for (const p of pairs)
      for (const part of parts) {
        const mine = rows.filter((r) => r.text === text && about(p, part)(r));
        if (mine.length) perFormula.get(p.formula).push(share(mine) - share(without.filter(about(p, part))));
      }
    const means = new Map([...perFormula].filter(([, xs]) => xs.length).map(([id, xs]) => [id, mean(xs)]));
    const got = draws.map((d) => mean(d.filter((id) => means.has(id)).map((id) => means.get(id)))).sort((x, y) => x - y);
    return {
      more_than_without: round(mean([...means.values()])),
      interval_95: [round(got[Math.floor(0.025 * got.length)]), round(got[Math.floor(0.975 * got.length)])],
      by_formula: Object.fromEntries([...means].map(([id, x]) => [id, round(x)])),
    };
  };
  const count = (xs) => ({ files: xs.length, noticed: yes(xs) });
  const has = (p) => pairs.some((q) => q.formula === p.formula && q.model === p.author && String(q.attempt) === p.attempt);
  const before = without.filter(has);
  const result = {
    without_text: { from: 'study/twins/results.csv', own: count(before.filter((r) => r.part === 'own')), twin: count(before.filter((r) => r.part === 'twin')) },
  };
  for (const text of TEXTS) {
    const mine = rows.filter((r) => r.text === text);
    result[text] = {
      all: count(mine),
      own: count(mine.filter((r) => r.part === 'own')),
      twin: count(mine.filter((r) => r.part === 'twin')),
      false_alarms_on_the_correct_function: yes(mine, 'false_alarm'),
      main_result: one(text, PARTS),
      own_alone: one(text, ['own']),
      twin_alone: one(text, ['twin']),
      by_model: Object.fromEntries(MODELS.map((m) => [m, Object.fromEntries(PARTS.map((part) => [part, count(mine.filter((r) => r.author === m && r.part === part))]))])),
    };
  }
  result.replies = { wanted: all.length, yes: rows.length, blocked: all.filter((r) => r.reply === 'blocked').length, missing: all.filter((r) => r.reply === 'MISSING').length };
  writeFileSync(join(out, 'RESULTS.json'), `${JSON.stringify(result, null, 2)}\n`);
  console.log(JSON.stringify(result, null, 1));
}

const steps = { fingerprints, score, analyse };
if (!steps[process.argv[2]]) throw new Error('usage: score.mjs fingerprints|score|analyse');
steps[process.argv[2]]();
