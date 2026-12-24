/**
 * The runner of study/PLAN.md: how many small planted mistakes do a project's own unit tests notice, and how many do its
 * comparisons with published values notice?
 *
 *   node scripts/study/run.ts --out study/results ../a ../b ...
 *
 * It writes nothing into the measured projects. Each needs `src/core`, `src/proof/checks.ts`, `src/proof/harness.ts` and
 * its dependencies installed. Build this project first (npm run build:lib).
 */
import { spawn, spawnSync } from 'node:child_process';
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join, relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { buildSwitched } from '../../src/cli/bundle.ts';
import { findCode } from '../../src/cli/files.ts';
import { instrument } from '../../src/core/instrument.ts';
import { SEED } from '../../src/core/measure.ts';
import type { Mistake, Place, Site } from '../../src/core/mistakes.ts';
import { draw, Mt19937 } from '../../src/core/random.ts';
import { csvLine, HEADER, summarise } from './summarise.ts';

const root = resolve(import.meta.dirname, '../..');
/** Mistakes for which the project's real test command is run as well. */
const REAL_RUNS = 20;

type Sampled = Mistake & { place: Place };
interface Found {
  reached: boolean;
  by: string[];
  how: string;
}
interface Row {
  index: number;
  unit: Found;
  known: Found;
  own: boolean;
}
interface Baseline {
  usual: number;
  unit: number;
  unitOwn: number;
  known: number;
  places: number;
  possible: number;
  sampled: Sampled[];
  leftOut: { item: string; why: string }[];
}

const walk = (folder: string): string[] =>
  existsSync(folder)
    ? readdirSync(folder, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(join(folder, e.name)) : [join(folder, e.name)],
      )
    : [];

/** Test files that the plan leaves out, and why. */
function whyLeftOut(text: string): string | undefined {
  if (/child_process|playwright|puppeteer|worker_threads/.test(text))
    return 'starts another program or a browser';
  if (/createServer|\.listen\(/.test(text)) return 'starts a server';
  if (/toMatch(?:Inline|File)?Snapshot|vi\.(?:mock|doMock|stub|spy|useFake)/.test(text))
    return 'needs parts of Vitest that work only in its own process';
  return undefined;
}

async function bodies(project: string, folder: string) {
  const targets = findCode(['src/core/**/*.ts'], project);
  const job = { folder: project, root: project, targets };
  const entry = `export { groups } from './src/proof/checks.ts';\nexport { runCheck } from './src/proof/harness.ts';`;
  const known = await buildSwitched({ ...job, entry });
  writeFileSync(join(folder, 'known.js'), known.body);
  const unit: { name: string; body: string }[] = [];
  const leftOut: Baseline['leftOut'] = [];
  const files = walk(join(project, 'tests')).filter((f) => f.endsWith('.test.ts'));
  for (const file of files.sort()) {
    const name = relative(project, file);
    const text = readFileSync(file, 'utf8');
    // These compare with published values, so they belong to the other list.
    if (basename(file) === 'proof.test.ts' || /['"][^'"]*src\/proof\//.test(text)) continue;
    const why = whyLeftOut(text);
    if (why) leftOut.push({ item: name, why });
    else {
      const body = `unit-${unit.length}.js`;
      const entry = `import ${JSON.stringify(file)};`;
      try {
        writeFileSync(
          join(folder, body),
          (await buildSwitched({ ...job, entry, external: ['vitest'] })).body,
        );
        unit.push({ name, body });
      } catch (e) {
        leftOut.push({
          item: name,
          why: `cannot be loaded afresh for every mistake: ${(e as Error).message}`,
        });
      }
    }
  }
  return {
    sites: known.sites,
    targets,
    unit,
    known: [{ name: 'src/proof/checks.ts', body: 'known.js' }],
    leftOut,
  };
}

/** Runs suite.mjs until every mistake has been planted, starting again after one that stops the process. */
async function measure(
  project: string,
  folder: string,
  job: { sites: Site[]; unit: object[]; known: object[] },
  places: number | undefined,
): Promise<{ baseline: Baseline; rows: Row[] }> {
  symlinkSync(join(project, 'node_modules'), join(folder, 'node_modules'));
  copyFileSync(join(root, 'lib/index.js'), join(folder, 'core.mjs'));
  copyFileSync(join(import.meta.dirname, 'suite.mjs'), join(folder, 'suite.test.mjs'));
  writeFileSync(
    join(folder, 'vitest.config.mjs'),
    "export default { test: { include: ['suite.test.mjs'], pool: 'forks', testTimeout: 0 } };",
  );
  const out = join(folder, 'out.jsonl');
  const rows: Row[] = [];
  const stopped: { index: number; list: string; how: string }[] = [];
  let baseline: Baseline | undefined;
  for (;;) {
    rmSync(out, { force: true });
    writeFileSync(
      join(folder, 'job.json'),
      JSON.stringify({ project, seed, places, from: rows.length, stopped, ...job }),
    );
    const end = await watch(folder, out);
    const messages = end.lines.map((l) => JSON.parse(l));
    const refused = messages.find((m) => m.is === 'refused');
    if (refused) throw new Error(refused.why);
    baseline ??= messages.find((m) => m.is === 'baseline');
    if (!baseline) throw new Error(`its lists could not be run: ${end.said.trim().slice(-600)}`);
    rows.push(...messages.filter((m) => m.is === 'row'));
    const last = messages.at(-1);
    if (last.is === 'done') return { baseline, rows };
    if (last.is !== 'start') throw new Error(`the runner stopped: ${end.said.trim().slice(-600)}`);
    stopped.push({ index: last.index, list: last.list, how: end.killed ? 'hung' : 'crashed' });
  }
}

/** Starts Vitest in the folder and stops it when it has written nothing for ten seconds plus twenty times the usual. */
function watch(folder: string, out: string): Promise<{ lines: string[]; killed: boolean; said: string }> {
  const { promise, resolve: done } = Promise.withResolvers<{
    lines: string[];
    killed: boolean;
    said: string;
  }>();
  const lines = () => (existsSync(out) ? readFileSync(out, 'utf8').split('\n').slice(0, -1) : []);
  const child = spawn('npx', ['vitest', 'run'], { cwd: folder, detached: true });
  let said = '';
  let killed = false;
  let seen = 0;
  let since = Date.now();
  const hear = (t: Buffer) => {
    said = (said + t).slice(-4000);
  };
  child.stdout.on('data', hear);
  child.stderr.on('data', hear);
  const timer = setInterval(() => {
    const now = lines();
    if (now.length !== seen) [seen, since] = [now.length, Date.now()];
    const base = now.map((l) => JSON.parse(l)).find((m) => m.is === 'baseline');
    if (!base || Date.now() - since < 15_000 + 25 * base.usual) return;
    killed = true;
    // The whole group: npx, Vitest and the process that hangs.
    if (child.pid) process.kill(-child.pid, 'SIGKILL');
  }, 1000);
  child.on('close', () => {
    clearInterval(timer);
    done({ lines: lines(), killed, said });
  });
  return promise;
}

/** The real `vitest run` in a copy of the project that has one mistake in its core. */
function realRuns(
  project: string,
  targets: string[],
  sampled: Sampled[],
  skip: string[],
): Map<number, boolean> {
  const copy = mkdtempSync(join(tmpdir(), 'known-answer-copy-'));
  const results = new Map<number, boolean>();
  try {
    cpSync(project, copy, {
      recursive: true,
      filter: (from) => !['node_modules', '.git', 'dist'].includes(basename(from)),
    });
    symlinkSync(join(project, 'node_modules'), join(copy, 'node_modules'));
    const ka = join(copy, 'known-answer-switch.mjs');
    writeFileSync(join(copy, 'known-answer-core.mjs'), readFileSync(join(root, 'lib/index.js')));
    let count = 0;
    for (const file of targets) {
      const { code, sites } = instrument(readFileSync(file, 'utf8'), relative(project, file), count);
      count += sites.length;
      const from = JSON.stringify(ka);
      writeFileSync(join(copy, relative(project, file)), `import { $ka } from ${from}; ${code}`);
    }
    writeFileSync(
      ka,
      `import { Switch } from './known-answer-core.mjs';
const planted = JSON.parse(process.env.KNOWN_ANSWER_PLANTED);
// Vitest loads a file again for each test file, but the limit on loops must hold for all of them together.
export const $ka = (globalThis.$ka ??= new Switch(${count}, planted.site, planted.to));
$ka.limit = 5e8;
`,
    );
    const exclude = ['tests/proof.test.ts', ...skip].flatMap((f) => ['--exclude', f]);
    const test = (planted: object) =>
      spawnSync('npx', ['vitest', 'run', '--bail', '1', ...exclude], {
        cwd: copy,
        stdio: 'ignore',
        timeout: 600_000,
        env: { ...process.env, KNOWN_ANSWER_PLANTED: JSON.stringify(planted) },
      }).status !== 0;
    if (test({ site: -1 }))
      throw new Error('its tests fail in a copy of the project, with no mistake planted');
    const chosen = draw(
      sampled.map((_, i) => i),
      REAL_RUNS,
      new Mt19937(seed),
    );
    for (const i of chosen.sort((a, b) => a - b)) results.set(i, test(sampled[i] as Sampled));
    return results;
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
}

const { values, positionals } = parseArgs({
  options: {
    out: { type: 'string' },
    places: { type: 'string' },
    'no-real-runs': { type: 'boolean' },
    seed: { type: 'string' },
  },
  allowPositionals: true,
});
if (!values.out || positionals.length === 0) {
  console.error('node scripts/study/run.ts --out FOLDER PROJECT [PROJECT ...]');
  process.exit(2);
}
// The plan fixes the seed. Another one is for trying the runner without looking at the draw that the study will use.
const seed = values.seed ? Number(values.seed) : SEED;
const git = (project: string, ...args: string[]) =>
  spawnSync('git', args, { cwd: project, encoding: 'utf8' }).stdout.trim();

const lines = [csvLine(HEADER)];
const projects: object[] = [];
for (const given of positionals) {
  const project = realpathSync(resolve(given));
  const name = basename(project);
  const commit = git(project, 'rev-parse', '--short', 'HEAD');
  if (git(project, 'status', '--porcelain'))
    console.warn(
      `${name} has changes that are not committed; the commit does not describe what is measured.`,
    );
  const folder = mkdtempSync(join(tmpdir(), 'known-answer-study-'));
  try {
    if (spawnSync('npm', ['test'], { cwd: project, stdio: 'ignore' }).status !== 0)
      throw new Error('its own test command fails on the unbroken code');
    const { sites, targets, unit, known, leftOut } = await bodies(project, folder);
    const { baseline, rows } = await measure(
      project,
      folder,
      { sites, unit, known },
      values.places ? Number(values.places) : undefined,
    );
    const skip = leftOut.map((l) => l.item);
    const outside = walk(join(project, 'tests'))
      .filter((f) => /['"][^'"]*src\/proof\//.test(readFileSync(f, 'utf8')))
      .map((f) => relative(project, f));
    const real = values['no-real-runs']
      ? new Map<number, boolean>()
      : realRuns(project, targets, baseline.sampled, [...skip, ...outside]);
    const yes = (b: boolean) => (b ? 'yes' : 'no');
    for (const { index, unit: u, known: k, own } of rows) {
      const m = baseline.sampled[index] as Sampled;
      lines.push(
        csvLine([
          ...[name, commit, m.key, m.file, m.line, m.place, m.kind, m.was, m.now],
          ...[yes(u.reached), yes(k.reached), yes(u.by.length > 0), yes(k.by.length > 0)],
          ...[u.how, k.how, u.by[0] ?? '', k.by[0] ?? ''],
          real.has(index) ? (real.get(index) ? 'noticed' : 'missed') : '',
          yes(own),
        ]),
      );
    }
    const { sampled, leftOut: during, ...counts } = baseline;
    projects.push({
      project: name,
      commit,
      ...counts,
      sampled: sampled.length,
      leftOut: [...leftOut, ...during],
    });
    console.log(
      `${name}: ${rows.length} mistakes planted, ${unit.length} test files, ${baseline.known} known answers.`,
    );
  } catch (e) {
    projects.push({ project: name, commit, notMeasured: (e as Error).message });
    console.log(`${name} is left out: ${(e as Error).message}`);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}
mkdirSync(values.out, { recursive: true });
writeFileSync(join(values.out, 'mistakes.csv'), `${lines.join('\r\n')}\r\n`);
writeFileSync(join(values.out, 'projects.json'), `${JSON.stringify(projects, null, 2)}\n`);
summarise(values.out);
console.log(`Wrote mistakes.csv, projects.json, summary.json and summary.md to ${values.out}.`);
