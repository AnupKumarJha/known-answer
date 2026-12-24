// Runs inside the measured project's own Vitest, from a folder outside that project: both of its lists, first on the
// unbroken code and then once for each sampled mistake. run.ts writes job.json, copies this file and reads out.jsonl.
import { appendFileSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import * as vitest from 'vitest';
import { draw, Mt19937, planMistakes, Switch } from './core.mjs';

const here = process.cwd();
const job = JSON.parse(readFileSync('job.json', 'utf8'));
const say = (message) => appendFileSync(`${here}/out.jsonl`, `${JSON.stringify(message)}\n`);
const require = createRequire(`${job.project}/package.json`);
// The tests expect to be run from their own project.
process.chdir(job.project);
const LOOPS = 100_000;

try {
  const fc = require('fast-check');
  (fc.default ?? fc).configureGlobal({ seed: job.seed });
} catch {
  // The project does not use it.
}

/** `%s` and `$name` in the title of a test that is repeated for several rows. */
function title(text, row, i) {
  const values = Array.isArray(row) ? [...row] : [row];
  return String(text)
    .replace(/\$(\w+)/g, (_, name) => String(row?.[name]))
    .replace(/%([sdifjo#%])/g, (_, c) => (c === '#' ? i : c === '%' ? '%' : String(values.shift())));
}

/** What a test file sees instead of Vitest's own `it` and `describe`: they write tests down instead of running them. */
function registry() {
  const tests = [];
  const top = { name: '', beforeAll: [], beforeEach: [], afterEach: [], skip: false };
  let scope = top;
  const add = (name, a, b, { skip = false, fails = false, row } = {}) => {
    const fn = typeof a === 'function' ? a : b;
    const scopes = [];
    for (let s = scope; s; s = s.parent) scopes.unshift(s);
    if (typeof fn !== 'function' || skip || scopes.some((s) => s.skip)) return;
    const path = [...scopes.map((s) => s.name), name].filter(Boolean).join(' > ');
    const run = async (args) => {
      for (const s of scopes) {
        if (!s.ready) for (const hook of s.beforeAll) await hook();
        s.ready = true;
      }
      const after = scopes.flatMap((s) => s.afterEach);
      try {
        for (const s of scopes)
          for (const hook of s.beforeEach) {
            const undo = await hook();
            if (typeof undo === 'function') after.push(undo);
          }
        await fn(...(args ?? [{ expect: vitest.expect, onTestFinished: (f) => after.push(f) }]));
      } finally {
        for (const hook of after) await hook();
      }
    };
    tests.push({
      name: tests.some((t) => t.name === path) ? `${path} (${tests.length})` : path,
      text: `${fn} ${row === undefined ? '' : JSON.stringify(row)}`,
      run: async () => {
        if (!fails) return run(row?.args);
        let failed = false;
        await run(row?.args).catch(() => {
          failed = true;
        });
        if (!failed) throw new Error('expected to fail');
      },
    });
  };
  const variants = (f) => {
    f.each =
      (rows, ...more) =>
      (name, a, b) => {
        if (more.length || rows.raw) throw new Error('uses a table written as a template');
        rows.forEach(
          (row, i) => void f(title(name, row, i), a, b, { args: Array.isArray(row) ? row : [row] }),
        );
      };
    f.for = (rows) => (name, a, b) =>
      rows.forEach((row, i) => void f(title(name, row, i), a, b, { args: [row, { expect: vitest.expect }] }));
    return f;
  };
  const test = (options) => variants((name, a, b, row) => add(name, a, b, { ...options, row }));
  const it = Object.assign(test({}), {
    skip: test({ skip: true }),
    todo: () => {},
    fails: test({ fails: true }),
    concurrent: test({}),
    sequential: test({}),
    skipIf: (no) => test({ skip: Boolean(no) }),
    runIf: (yes) => test({ skip: !yes }),
  });
  const group = (skip) =>
    variants((name, a, b, row) => {
      const outer = scope;
      scope = { name: String(name), parent: outer, beforeAll: [], beforeEach: [], afterEach: [], skip };
      try {
        (typeof a === 'function' ? a : b)(...(row?.args ?? []));
      } finally {
        scope = outer;
      }
    });
  const describe = Object.assign(group(false), {
    skip: group(true),
    todo: () => {},
    concurrent: group(false),
    sequential: group(false),
    skipIf: (no) => group(Boolean(no)),
    runIf: (yes) => group(!yes),
  });
  const api = { ...vitest, it, test: it, describe, suite: describe, afterAll: () => {} };
  for (const hook of ['beforeAll', 'beforeEach', 'afterEach']) api[hook] = (f) => scope[hook].push(f);
  return { tests, api };
}

const compiled = new Map();
function load(file, ka) {
  if (!compiled.has(file))
    compiled.set(file, new Function('$ka', 'require', readFileSync(`${here}/${file}`, 'utf8')));
  const { tests, api } = registry();
  const exports = compiled.get(file)(ka, (id) => (id === 'vitest' ? api : require(id)));
  return { tests, exports };
}

/** The items of one list on freshly loaded code: [{ id, run, text }], or a file that does not load. */
function items(list, file, ka) {
  const { tests, exports } = load(file.body, ka);
  if (list === 'unit')
    return tests.map((t) => ({ id: `${file.name} > ${t.name}`, run: t.run, text: t.text }));
  return exports.groups.flatMap((g) =>
    g.checks.map((c) => ({
      id: c.id,
      run: async () => {
        const r = await exports.runCheck(c);
        if (r.verdict !== 'match') throw new Error(r.verdict === 'differs' ? 'differs' : (r.error ?? 'fail'));
      },
    })),
  );
}

/** Runs one item. `patience` in ms covers promises that never settle; run.ts covers code that never returns. */
async function attempt(item, patience) {
  let timer;
  try {
    const late = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('did not end')), patience);
    });
    await Promise.race([item.run(), late]);
    return { ok: true };
  } catch (e) {
    const message = String(e?.message ?? e);
    const failed = e?.name === 'AssertionError' || /^(fail|differs)$/.test(message);
    return { ok: false, how: message === 'did not end' ? 'hung' : failed ? 'differs' : 'crashed', message };
  } finally {
    clearTimeout(timer);
  }
}

const LISTS = { unit: job.unit, known: job.known };
const size = job.sites.length;

/** Which items pass on the unbroken code, twice, what each reaches, and which places hold text. */
async function baseline() {
  const out = { unit: [], known: [], text: new Uint8Array(size), leftOut: [] };
  for (const list of ['unit', 'known'])
    for (const file of LISTS[list]) {
      const entry = { file, onLoad: undefined, loadTicks: 0, items: new Map() };
      const twice = [];
      try {
        for (let round = 0; round < 2; round++) {
          const ka = new Switch(size);
          const found = items(list, file, ka);
          entry.onLoad = ka.seen.slice();
          entry.loadTicks = ka.ticks;
          const results = new Map();
          for (const item of found) {
            ka.seen.fill(0);
            ka.ticks = 0;
            const begun = performance.now();
            const r = await attempt(item, 600_000);
            results.set(item.id, {
              ...r,
              ticks: ka.ticks,
              reaches: ka.seen.slice(),
              ms: performance.now() - begun,
              text: item.text,
            });
          }
          for (let i = 0; i < size; i++) if (ka.text[i]) out.text[i] = 1;
          twice.push(results);
        }
      } catch (e) {
        out.leftOut.push({
          item: file.name,
          why: `does not load here: ${String(e?.message ?? e).slice(0, 200)}`,
        });
        continue;
      }
      for (const [id, first] of twice[0]) {
        const second = twice[1].get(id);
        if (first.ok && second?.ok) {
          first.reaches.forEach((_, i) => {
            if (second.reaches[i]) first.reaches[i] = 1;
          });
          entry.items.set(id, { ...first, ms: Math.max(first.ms, second.ms) });
        } else if (list === 'unit' || first.message !== 'differs')
          out.leftOut.push({
            item: id,
            why: first.ok || second?.ok ? 'gives changing results' : 'fails on the unbroken code',
          });
        else out.leftOut.push({ item: id, why: 'already marked as differing from its source' });
      }
      out[list].push(entry);
    }
  return out;
}

/** 400 places, half of them numbers, and one mistake at each: the rule in study/PLAN.md. */
function sample(text, places) {
  const mistakes = new Map();
  for (const m of planMistakes(job.sites)) {
    if (text[m.site]) continue;
    if (!mistakes.has(m.site)) mistakes.set(m.site, []);
    mistakes.get(m.site).push(m);
  }
  const usable = job.sites.filter((s) => mistakes.has(s.id));
  const numbers = usable.filter((s) => s.place === 'number');
  const others = usable.filter((s) => s.place !== 'number');
  const half = Math.floor(places / 2);
  const wantNumbers = Math.min(numbers.length, Math.max(half, places - others.length));
  const wantOthers = Math.min(others.length, places - wantNumbers);
  const random = new Mt19937(job.seed);
  const chosen = [...draw(numbers, wantNumbers, random), ...draw(others, wantOthers, random)];
  return {
    places: usable.length,
    possible: [...mistakes.values()].flat().length,
    chosen: chosen
      .sort((a, b) => a.id - b.id)
      .map((s) => {
        const here = mistakes.get(s.id);
        return { ...here[random.below(here.length)], place: s.place };
      }),
  };
}

/** Values the project's own list takes from publications, if they have four or more significant digits. */
function published(numbers) {
  const long = (text) => text.replace(/e.*$/i, '').replace(/\D/g, '').replace(/^0+/, '').length >= 4;
  const wanted = new Set(numbers.map(String).filter(long).map(Number));
  return (text) =>
    (text.match(/\d[\d_]*\.?\d*(?:e[+-]?\d+)?/gi) ?? []).some((t) => {
      const plain = t.replaceAll('_', '');
      return long(plain) && wanted.has(Math.abs(Number(plain)));
    });
}

async function plant(base, list, mistake, usual) {
  const out = { reached: false, by: [], how: '' };
  for (const entry of base[list]) {
    const always = entry.onLoad[mistake.site] === 1;
    const reached = [...entry.items].filter(([, r]) => always || r.reaches[mistake.site]);
    if (reached.length === 0) continue;
    out.reached = true;
    const ka = new Switch(size, mistake.site, mistake.to);
    ka.limit = 20 * entry.loadTicks + LOOPS;
    let found;
    try {
      found = new Map(items(list, entry.file, ka).map((i) => [i.id, i]));
    } catch {
      // Every item of the file is lost with it.
      out.by.push(...reached.map(([id]) => id));
      out.how ||= ka.ticks > ka.limit ? 'hung' : 'crashed';
      continue;
    }
    for (const [id, before] of reached) {
      ka.ticks = 0;
      ka.limit = 20 * before.ticks + LOOPS;
      const item = found.get(id);
      const r = item ? await attempt(item, 10_000 + 20 * usual) : { ok: false, how: 'crashed' };
      if (r.ok && ka.ticks <= ka.limit) continue;
      out.by.push(id);
      out.how ||= ka.ticks > ka.limit ? 'hung' : r.how;
    }
  }
  return out;
}

vitest.it('plants the sampled mistakes', { timeout: 0 }, async () => {
  const begun = performance.now();
  const base = await baseline();
  const usual = (performance.now() - begun) / 2;
  if (!base.known.length || !base.known.some((e) => e.items.size)) {
    say({ is: 'refused', why: 'No known answer passes on the unbroken code.', leftOut: base.leftOut });
    return;
  }
  // 400 mistakes, unless the lists are so slow that this would take more than two hours.
  const places = job.places ?? ((usual * 400) / 3_600_000 > 2 ? 200 : 400);
  const drawn = sample(base.text, places);
  const exports = load(LISTS.known[0].body, new Switch(size)).exports;
  const expected = exports.groups.flatMap((g) => g.checks.map((c) => c.expected)).filter(Number.isFinite);
  const borrowed = published(expected.map(Math.abs));
  const ownOnly = new Map(base.unit.flatMap((e) => [...e.items].map(([id, r]) => [id, !borrowed(r.text)])));
  const count = (list) => base[list].reduce((n, e) => n + e.items.size, 0);
  say({
    is: 'baseline',
    usual,
    unit: count('unit'),
    unitOwn: [...ownOnly.values()].filter(Boolean).length,
    known: count('known'),
    places: drawn.places,
    possible: drawn.possible,
    sampled: drawn.chosen,
    leftOut: base.leftOut,
  });
  for (let i = job.from; i < drawn.chosen.length; i++) {
    const result = {};
    for (const list of ['unit', 'known']) {
      say({ is: 'start', index: i, list });
      const stopped = job.stopped?.find((s) => s.index === i && s.list === list);
      result[list] = stopped
        ? { reached: true, by: ['(had to be stopped)'], how: stopped.how }
        : await plant(base, list, drawn.chosen[i], usual);
    }
    const own = result.unit.by.some((id) => ownOnly.get(id) ?? true);
    say({ is: 'row', index: i, ...result, own });
  }
  say({ is: 'done' });
});
