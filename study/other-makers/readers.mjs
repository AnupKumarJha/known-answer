// Part B of RULE.md: do models of another maker notice the mistakes that Claude models made? Written while the calls were running, before any reply was read.
//   node study/other-makers/readers.mjs score      runs each reader's tests on the wrong function and on the correct one, writes readers.csv
//   node study/other-makers/readers.mjs analyse    computes the numbers of REPORT.md, parts A and B, writes RESULTS.json
// The marks (noticed, silent, any alarm) are those of study/twins/score.mjs.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { codeOf, here, MODELS } from './score.mjs';

const twins = join(import.meta.dirname, '../twins');
const modules = resolve(import.meta.dirname, '../../node_modules');
const formulas = JSON.parse(readFileSync(join(here, 'formulas.json'), 'utf8'));
const pairs = JSON.parse(readFileSync(join(twins, 'pairs.json'), 'utf8'));

function vitest(files) {
  const folder = realpathSync(mkdtempSync(join(tmpdir(), 'readers-')));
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
        return { name: `${t.fullName} #${again}`, status: t.status };
      });
      results.set(relative(join(folder, 'run'), r.name).replace('/reply.test.ts', ''), { tests, file: r.status, message: r.message });
    }
    return results;
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

const COLUMNS = 'formula,author,attempt,reader,more_than_1_percent_off,ratio,reply,tests,fail_on_wrong_only,fail_on_both,fail_on_correct_only,noticed,silent,any_alarm,remark'.split(',');
const cell = (x) => (/[",\n]/.test(String(x ?? '')) ? `"${String(x).replaceAll('"', '""')}"` : String(x ?? ''));

function score() {
  const rows = pairs.flatMap((p) =>
    MODELS.map((reader) => ({
      formula: p.formula,
      author: p.model,
      attempt: p.attempt,
      reader,
      more_than_1_percent_off: p.more_than_1_percent_off ? 'yes' : 'no',
      ratio: p.own_ratio,
      at: join(here, 'replies/claude', p.model, `${p.formula}-${p.attempt}.${reader}`),
      wrong: join(twins, 'pairs/own', p.model, `${p.formula}-${p.attempt}.ts`),
    })),
  );
  const files = [];
  rows.forEach((r, i) => {
    r.reply = existsSync(`${r.at}.reply.txt`) ? 'yes' : existsSync(`${r.at}.blocked.txt`) ? 'blocked' : 'MISSING';
    if (r.reply !== 'yes') return;
    const f = formulas.find((x) => x.id === r.formula);
    const test = codeOf(readFileSync(`${r.at}.reply.txt`, 'utf8'), f.function);
    files.push({ key: `${i}/wrong`, id: f.id, test, code: readFileSync(r.wrong, 'utf8') });
    files.push({ key: `${i}/right`, id: f.id, test, code: readFileSync(join(here, 'right', `${f.id}.ts`), 'utf8') });
  });
  const results = vitest(files);
  rows.forEach((r, i) => {
    if (r.reply !== 'yes') return;
    const w = results.get(`${i}/wrong`);
    const c = results.get(`${i}/right`);
    const both = w.tests.map((t, k) => [t, w.tests.length === c.tests.length ? c.tests[k] : c.tests.find((x) => x.name === t.name)]);
    const ran = both.filter(([a, b]) => b && [a, b].every((t) => t.status === 'passed' || t.status === 'failed'));
    const n = (a, b) => ran.filter(([x, y]) => x.status === a && y.status === b).length;
    const failsAlone = w.file === 'failed' && !w.tests.some((t) => t.status === 'failed');
    Object.assign(r, { tests: ran.length, fail_on_wrong_only: n('failed', 'passed'), fail_on_both: n('failed', 'failed'), fail_on_correct_only: n('passed', 'failed') });
    r.noticed = r.fail_on_wrong_only ? 'yes' : 'no';
    r.any_alarm = r.fail_on_wrong_only + r.fail_on_both ? 'yes' : 'no';
    r.silent = ran.length > 0 && !failsAlone && r.any_alarm === 'no' ? 'yes' : 'no';
    if (!w.tests.length && !c.tests.length) r.remark = `the test file does not run: ${String(w.message).split('\n')[0]}`;
    else if (w.tests.length !== c.tests.length) r.remark = `READ: ${w.tests.length} tests on the wrong function, ${c.tests.length} on the correct one`;
    else if (failsAlone) r.remark = `READ: the file fails outside its tests: ${String(w.message).split('\n')[0]}`;
  });
  writeFileSync(join(here, 'readers.csv'), `${[COLUMNS.join(','), ...rows.map((r) => COLUMNS.map((c) => cell(r[c])).join(','))].join('\n')}\n`);
  console.log(`${rows.length} rows, ${rows.filter((r) => r.reply === 'yes').length} with a reply`);
  for (const r of rows.filter((x) => x.remark)) console.log(`${r.author} ${r.formula}-${r.attempt} read by ${r.reader}: ${r.remark}`);
}

/** A table without its last column, which is the only one that can hold a comma. For results.csv, where "field" can, quotes are read. */
function table(file) {
  const cells = [[]];
  let field = '';
  let quoted = false;
  const text = readFileSync(file, 'utf8');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') field += text[++i];
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',' || c === '\n') {
      cells.at(-1).push(field);
      field = '';
      if (c === '\n') cells.push([]);
    } else field += c;
  }
  const [head, ...rows] = cells.filter((r) => r.length > 1);
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

function analyse() {
  let a = 20261225 >>> 0;
  const roll = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const ids = formulas.map((f) => f.id).sort();
  const draws = Array.from({ length: 10_000 }, () => ids.map(() => ids[Math.floor(roll() * ids.length)]));
  const mean = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;
  const round = (x) => Math.round(x * 10_000) / 10_000;
  const middle95 = (xs) => {
    xs.sort((x, y) => x - y);
    return [round(xs[Math.floor(0.025 * xs.length)]), round(xs[Math.min(xs.length - 1, Math.floor(0.975 * xs.length))])];
  };
  /** Count and share of the rows that satisfy "hit"; whole formulas are drawn again for the interval. */
  const share = (rows, hit) => {
    const per = new Map(ids.map((id) => [id, [rows.filter((r) => r.formula === id && hit(r)).length, rows.filter((r) => r.formula === id).length]]));
    const got = [];
    for (const d of draws) {
      const n = d.reduce((s, id) => s + per.get(id)[0], 0);
      const of = d.reduce((s, id) => s + per.get(id)[1], 0);
      if (of) got.push(n / of);
    }
    const count = rows.filter(hit).length;
    return { count, of: rows.length, share: rows.length ? round(count / rows.length) : null, interval_95: got.length ? middle95(got) : null };
  };

  const results = table(join(here, 'results.csv'));
  const code = results.filter((r) => r.kind === 'code');
  const wrong = code.filter((r) => r.class === 'wrong');
  const control = results.filter((r) => r.kind === 'control');
  const forModel = (rows) => (m) => rows.filter((r) => r.model === m);
  const partA = {
    own_mistakes_noticed: share(wrong, (r) => r.noticed === 'yes'),
    own_mistakes_all_tests_pass: share(wrong, (r) => r.all_green === 'yes'),
    false_alarms_on_correct_code: share(control, (r) => r.false_alarm === 'yes'),
    by_model: Object.fromEntries(
      MODELS.map((m) => {
        const n = (c) => forModel(code)(m).filter((r) => r.class === c).length;
        const w = forModel(wrong)(m);
        return [m, { attempts: forModel(code)(m).length, right: n('right'), wrong: n('wrong'), declined: n('declined'), not_runnable: n('not runnable'), noticed: w.filter((r) => r.noticed === 'yes').length, all_tests_pass: w.filter((r) => r.all_green === 'yes').length, false_alarms: forModel(control)(m).filter((r) => r.false_alarm === 'yes').length, controls: forModel(control)(m).length }];
      }),
    ),
  };

  const readers = table(join(here, 'readers.csv')).filter((r) => r.reply === 'yes');
  const own = table(join(twins, 'results.csv')).filter((r) => r.part === 'own' && r.reply === 'yes');
  const family = table(join(twins, 'results.csv')).filter((r) => r.part === 'other' && r.reply === 'yes');
  const compare = (mark, keep) => {
    const each = [];
    for (const p of pairs.filter(keep)) {
      const of = (rows) => rows.filter((r) => r.formula === p.formula && r.author === p.model && r.attempt === String(p.attempt)).map((r) => (r[mark] === 'yes' ? 1 : 0));
      const [o, s, x] = [of(own), of(family), of(readers)];
      if (o.length && x.length) each.push({ formula: p.formula, own: mean(o), family: s.length ? mean(s) : null, other: mean(x), n: [o, s, x].map((v) => [v.reduce((q, y) => q + y, 0), v.length]) });
    }
    const by = (what) => new Map([...new Set(each.map((e) => e.formula))].map((id) => [id, mean(each.filter((e) => e.formula === id).map(what))]));
    const difference = by((e) => e.other - e.own);
    const got = [];
    for (const d of draws) {
      const xs = d.filter((id) => difference.has(id)).map((id) => difference.get(id));
      if (xs.length) got.push(mean(xs));
    }
    const total = (i) => ({ yes: each.reduce((s, e) => s + e.n[i][0], 0), files: each.reduce((s, e) => s + e.n[i][1], 0) });
    return { functions: each.length, formulas: difference.size, author_model: total(0), other_claude_models: total(1), other_makers: total(2), share_author_by_formula: round(mean([...by((e) => e.own).values()])), share_other_makers_by_formula: round(mean([...by((e) => e.other).values()])), other_makers_less_author: round(mean([...difference.values()])), interval_95: middle95(got), by_formula: Object.fromEntries([...difference].map(([id, d]) => [id, round(d)])) };
  };
  const far = (p) => p.more_than_1_percent_off;
  const result = {
    part_A_own_mistakes: partA,
    part_B_other_makers_read_claude: {
      noticed_all_33: compare('noticed', () => true),
      noticed_more_than_1_percent_off: compare('noticed', far),
      silent_all_33: compare('silent', () => true),
      any_alarm_all_33: compare('any_alarm', () => true),
      noticed_by_reader: Object.fromEntries(MODELS.map((m) => [m, { files: readers.filter((r) => r.reader === m).length, noticed: readers.filter((r) => r.reader === m && r.noticed === 'yes').length, silent: readers.filter((r) => r.reader === m && r.silent === 'yes').length }])),
    },
  };
  writeFileSync(join(here, 'RESULTS.json'), `${JSON.stringify(result, null, 2)}\n`);
  console.log(JSON.stringify(result, null, 1));
}

const steps = { score, analyse };
if (!steps[process.argv[2]]) throw new Error('usage: readers.mjs score|analyse');
steps[process.argv[2]]();
