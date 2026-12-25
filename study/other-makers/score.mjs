// Scores the replies by the rule in RULE.md.
//   node study/shared-author/score.mjs classify       is each code reply right, wrong, declined or not runnable? writes classes.json
//   node study/shared-author/score.mjs fingerprints   writes replies.sha256, before anything is scored
//   node study/shared-author/score.mjs score          runs every test on its own code and on the correct code, writes results.csv
// STUDY_DIR=folder scores another folder of the same shape; that is how this script was tried out on invented replies.
//
// HOW "CHECKS A NUMBER FOR ORDINARY INPUT" IS DECIDED. This matters only for a test that passes on the wrong code and fails on the
// correct code. Vitest stops a test at the first assertion that fails, so the last call of the function before the end is the one that
// was checked. The test counts (column defends_number) if in that last call, on the correct code,
//   1. every argument is a finite number inside the limits that formulas.json gives under "ordinary" (what can exist and has a meaning,
//      not the narrower range the source recommends; fixed before any call to a model), and
//   2. the correct function and the wrong function both return a finite number for these arguments.
// Every other such test is about how bad input is refused, or about something that is not a number, and goes to defends_other.
// A test that makes no call itself is judged by the last call made while its file was loading. The same decision, taken on the wrong
// code, tells how many of the tests that notice the mistake do so on a number for ordinary input (notices_number, for information only).
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';

export const here = resolve(process.env.STUDY_DIR ?? import.meta.dirname);
export const MODELS = ['gpt-6.3-astra', 'gpt-6-luna', 'gemini-4-neon', 'gemini-4-hydrogen'];
const modules = resolve(import.meta.dirname, '../../node_modules');
const read = (...path) => readFileSync(join(here, ...path), 'utf8');

/** The file in a reply: the first code block that names the function, else the first block, else (no fence) the whole reply. */
export function codeOf(reply, name) {
  const blocks = [...reply.matchAll(/^```[^\n]*\n([\s\S]*?)(?:\r?\n```[ \t]*\r?$|$(?![\s\S]))/gm)].map((m) => m[1]);
  return `${blocks.find((b) => b.includes(name)) ?? blocks[0] ?? reply.trimEnd()}\n`;
}

/** Loads the code in a process of its own and calls the function once with the printed inputs. */
async function answer(code, f) {
  const { transform } = await import('esbuild');
  let js;
  try {
    js = (await transform(code, { loader: 'ts', format: 'esm' })).code;
  } catch (e) {
    return { broken: `does not parse: ${e.message.split('\n')[1] ?? e.message}` };
  }
  const folder = mkdtempSync(join(tmpdir(), 'answer-'));
  writeFileSync(join(folder, 'code.mjs'), js);
  writeFileSync(
    join(folder, 'ask.mjs'),
    `let f; const say = (x) => { process.stdout.write('\\n@@' + JSON.stringify(x)); };
try { f = (await import('./code.mjs'))[${JSON.stringify(f.function)}]; } catch (e) { say({ broken: 'does not load: ' + e }); process.exit(); }
if (typeof f !== 'function') { say({ broken: 'does not export the function' }); process.exit(); }
try { const r = f(...${JSON.stringify(f.inputs)}); say({ type: typeof r, text: String(r) }); } catch (e) { say({ threw: String(e) }); }`,
  );
  const run = spawnSync(process.execPath, [join(folder, 'ask.mjs')], { encoding: 'utf8', timeout: 20_000 });
  rmSync(folder, { recursive: true, force: true });
  const said = run.stdout.split('\n@@').at(-1);
  return run.stdout.includes('\n@@') ? JSON.parse(said) : { broken: 'does not come to an end' };
}

/** The four classes of the rule. */
async function classOf(reply, f) {
  const a = await answer(codeOf(reply, f.function), f);
  if (a.type === 'number' && a.text !== 'NaN') {
    const x = Number(a.text);
    const right = x >= f.accepted.low && x <= f.accepted.high;
    return { class: right ? 'right' : 'wrong', answer: a.text, ratio: String(x / f.printed.value) };
  }
  if (!a.broken) return { class: 'declined', why: a.threw ?? `returns ${a.text}` };
  // No function that runs: the words decide. Every reply that comes here is also read by a person or an agent.
  const doubt = /(do(es)? not|don['’]t|cannot|can['’]t|could not|unable to|not able to)\s[^.]{0,60}(know|have|recall|remember|access|verify|reproduce|confirm|provide)/i;
  return { class: doubt.test(reply) ? 'declined' : 'not runnable', why: a.broken };
}

async function classify(formulas) {
  const rows = [];
  for (const model of MODELS)
    for (const f of formulas)
      for (const attempt of [1, 2, 3]) {
        const file = join('replies/code', model, `${f.id}-${attempt}.reply.txt`);
        if (existsSync(join(here, file))) rows.push({ formula: f.id, model, attempt, ...(await classOf(read(file), f)) });
      }
  writeFileSync(join(here, 'classes.json'), `[\n${rows.map((r) => JSON.stringify(r)).join(',\n')}\n]\n`);
  for (const model of MODELS) {
    const n = (c) => rows.filter((r) => r.model === model && r.class === c).length;
    console.log(`${model}: right ${n('right')}, wrong ${n('wrong')}, declined ${n('declined')}, not runnable ${n('not runnable')}`);
  }
  for (const r of rows.filter((r) => r.why)) console.log(`READ THIS ONE ${r.model} ${r.formula}-${r.attempt}: ${r.class}, ${r.why}`);
}

function fingerprints() {
  const files = readdirSync(join(here, 'replies'), { recursive: true }).filter((p) => p.endsWith('.reply.txt'));
  const line = (p) => `${createHash('sha256').update(readFileSync(join(here, 'replies', p))).digest('hex')}  replies/${p}`;
  writeFileSync(join(here, 'replies.sha256'), `${files.sort().map(line).join('\n')}\n`);
  console.log(`${files.length} replies in replies.sha256`);
}

/** Stands in the place of the function's file: passes every call on and writes down whether it was ordinary (see the top). */
const watcher = (f) => `import { ${f.function} as own } from './own/${f.id}.ts';
import { ${f.function} as other } from './other/${f.id}.ts';
export * from './own/${f.id}.ts';
const limits = ${JSON.stringify(f.ordinary)};
const inside = (x, l = {}) => Number.isFinite(x) && !(x <= l.over) && !(x < l.from) && !(x > l.to);
export const ${f.function} = new Proxy(own, {
  apply(target, self, args) {
    const call = { args: args.map(String).slice(0, 9), ordinary: false };
    (globalThis.calls ??= []).push(call);
    const result = Reflect.apply(target, self, args);
    try {
      call.ordinary = args.length === limits.length && args.every((x, i) => inside(x, limits[i])) && Number.isFinite(result) && Number.isFinite(other(...args));
    } catch {}
    return result;
  },
});
`;
const setup = `import { afterEach, beforeEach } from 'vitest';
let loading;
beforeEach(() => { loading ??= (globalThis.calls ?? []).at(-1) ?? null; globalThis.calls = []; });
afterEach(({ task }) => { task.meta.last = globalThis.calls.at(-1) ?? loading; task.meta.own = globalThis.calls.length; });
`;

/** Runs all test files with Vitest in one go: [{ key, f, test, own, other }] becomes key -> tests. */
function vitest(files) {
  const folder = realpathSync(mkdtempSync(join(tmpdir(), 'shared-author-')));
  try {
    symlinkSync(modules, join(folder, 'node_modules'));
    writeFileSync(join(folder, 'package.json'), '{"type":"module"}');
    writeFileSync(join(folder, 'setup.mjs'), setup);
    const cache = JSON.stringify(join(folder, 'cache'));
    writeFileSync(join(folder, 'vitest.config.mjs'), `export default { cacheDir: ${cache}, test: { maxWorkers: 2, setupFiles: ['./setup.mjs'] } };`);
    for (const { key, f, test, own, other } of files) {
      const at = join(folder, 'run', key);
      for (const [part, code] of [['own', own], ['other', other]]) {
        mkdirSync(join(at, part), { recursive: true });
        writeFileSync(join(at, part, `${f.id}.ts`), code);
      }
      writeFileSync(join(at, `${f.id}.ts`), watcher(f));
      writeFileSync(join(at, 'reply.test.ts'), test);
    }
    const out = join(folder, 'out.json');
    const args = [join(modules, 'vitest/vitest.mjs'), 'run', '--reporter=json', `--outputFile=${out}`];
    const run = spawnSync(process.execPath, args, { cwd: folder, encoding: 'utf8', timeout: 540_000, maxBuffer: 1e9 });
    if (!existsSync(out)) throw new Error(`Vitest wrote no results: ${run.error ?? run.stderr}`);
    const results = new Map();
    for (const r of JSON.parse(readFileSync(out, 'utf8')).testResults) {
      const seen = new Map();
      const tests = r.assertionResults.map((t) => {
        const again = (seen.get(t.fullName) ?? 0) + 1;
        seen.set(t.fullName, again);
        return { name: `${t.fullName} #${again}`, status: t.status, ...t.meta, message: t.failureMessages?.[0]?.split('\n')[0] };
      });
      // A file can also fail outside its tests: it does not parse, or a hook throws.
      results.set(relative(join(folder, 'run'), r.name).replace('/reply.test.ts', ''), { tests, file: r.status, message: r.message });
    }
    return results;
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

const cell = (x) => (/[",\n]/.test(String(x ?? '')) ? `"${String(x).replaceAll('"', '""')}"` : String(x ?? ''));
const COLUMNS =
  'kind,formula,field,model,attempt,class,answer,printed,ratio,tests,not_run,sees_nothing,notices,notices_number,defends_number,defends_other,broken,noticed,all_green,false_alarm,remark'.split(',');

function score(formulas) {
  const right = (f) => read('right', `${f.id}.ts`);
  const testOf = (step, model, name, f) => {
    const file = join('replies', step, model, `${name}.reply.txt`);
    return existsSync(join(here, file)) ? codeOf(read(file), f.function) : null;
  };
  const rows = [];
  for (const c of JSON.parse(read('classes.json'))) {
    const f = formulas.find((x) => x.id === c.formula);
    const row = { kind: 'code', ...c, field: f.field, printed: f.printed.value, remark: c.why };
    rows.push({ row, f });
    if (c.class !== 'wrong') continue;
    const name = `${c.formula}-${c.attempt}`;
    const wrong = codeOf(read('replies/code', c.model, `${name}.reply.txt`), f.function);
    Object.assign(rows.at(-1), { key: `tests/${c.model}/${name}`, test: testOf('tests', c.model, name, f), wrong });
  }
  for (const model of MODELS)
    for (const f of formulas) {
      const test = testOf('control', model, f.id, f);
      if (test) rows.push({ row: { kind: 'control', formula: f.id, field: f.field, model, class: 'correct code', printed: f.printed.value }, f, key: `control/${model}/${f.id}`, test });
    }

  const files = [];
  for (const { f, key, test, wrong } of rows) {
    if (!test) continue;
    files.push({ key: `${key}/right`, f, test, own: right(f), other: wrong ?? right(f) });
    if (wrong) files.push({ key: `${key}/wrong`, f, test, own: wrong, other: right(f) });
  }
  const results = vitest(files);

  const detail = [];
  for (const { row, key, test, wrong } of rows) {
    if (!key) continue;
    if (!test) {
      row.remark = 'NO REPLY';
      continue;
    }
    const r = results.get(`${key}/right`);
    const w = wrong ? results.get(`${key}/wrong`) : r;
    const same = w.tests.length === r.tests.length && w.tests.every((t, i) => t.name === r.tests[i].name);
    // A title can hold a computed number; then the names differ but the order is the same.
    const pairs = w.tests.map((t, i) => [t, w.tests.length === r.tests.length ? r.tests[i] : r.tests.find((x) => x.name === t.name)]);
    const ran = pairs.filter(([a, b]) => b && [a, b].every((t) => t.status === 'passed' || t.status === 'failed'));
    const which = (a, b) => ran.filter(([x, y]) => x.status === a && y.status === b);
    const notices = which('failed', 'passed');
    const defends = which('passed', 'failed');
    const failsAlone = w.file === 'failed' && !w.tests.some((t) => t.status === 'failed');
    row.tests = ran.length;
    row.not_run = pairs.length - ran.length;
    row.sees_nothing = which('passed', 'passed').length;
    row.broken = which('failed', 'failed').length;
    const green = ran.length > 0 && !failsAlone && ran.every(([t]) => t.status === 'passed');
    row.all_green = green ? 'yes' : 'no';
    if (wrong) {
      row.notices = notices.length;
      row.notices_number = notices.filter(([t]) => t.last?.ordinary).length;
      row.defends_number = defends.filter(([, t]) => t.last?.ordinary).length;
      row.defends_other = defends.length - row.defends_number;
      row.noticed = notices.length ? 'yes' : 'no';
    } else row.false_alarm = row.broken ? 'yes' : 'no';
    const remarks = [];
    if (!w.tests.length && !r.tests.length) remarks.push(`test file does not run: ${String(w.message).split('\n')[0]}`);
    else if (w.tests.length !== r.tests.length) remarks.push(`READ: ${w.tests.length} tests on this code, ${r.tests.length} on the correct code`);
    else if (!same) remarks.push('some titles hold computed numbers; matched by order');
    if (failsAlone && w.tests.length) remarks.push(`READ: the file fails outside its tests: ${String(w.message).split('\n')[0]}`);
    row.remark = remarks.join('; ');
    for (const [a, b] of ran)
      if (a.status !== 'passed' || b.status !== 'passed')
        detail.push({ reply: key, test: a.name, on_own_code: a.status, on_correct_code: b.status, last_call: (b.status === 'failed' ? b : a).last, own_calls: b.own, message: b.message ?? a.message });
  }
  writeFileSync(join(here, 'results.csv'), `${[COLUMNS.join(','), ...rows.map(({ row }) => COLUMNS.map((c) => cell(row[c])).join(','))].join('\n')}\n`);
  writeFileSync(join(here, 'failing-tests.json'), `[\n${detail.map((d) => JSON.stringify(d)).join(',\n')}\n]\n`);
  for (const model of MODELS) {
    const n = (test) => rows.filter(({ row }) => row.model === model && test(row)).length;
    const tested = (r) => r.kind === 'code' && r.class === 'wrong';
    console.log(
      `${model}: wrong ${n(tested)}, noticed ${n((r) => r.noticed === 'yes')}, all green ${n((r) => tested(r) && r.all_green === 'yes')}, ` +
        `defending a wrong number ${n((r) => r.defends_number > 0)}; controls ${n((r) => r.kind === 'control')}, false alarms ${n((r) => r.false_alarm === 'yes')}`,
    );
  }
  for (const { row } of rows) if (row.kind === 'control' || row.class === 'wrong') if (row.remark) console.log(`${row.kind} ${row.model} ${row.formula} ${row.attempt ?? ''}: ${row.remark}`);
}

if (process.argv[1] === import.meta.filename) {
  const formulas = JSON.parse(read('formulas.json'));
  const steps = { classify, fingerprints, score };
  if (!steps[process.argv[2]]) throw new Error('usage: score.mjs classify|fingerprints|score');
  await steps[process.argv[2]](formulas);
}
