// Asks the models, by the rule in RULE.md. One call for each reply, each in a fresh conversation from a new empty folder, no tools.
//   node study/open-book/run.mjs RAW         all calls that have no reply yet, in the shuffled order
//   node study/open-book/run.mjs --list      only shows how many calls there are, and one request of each kind
// RAW is a folder outside the repository for the unshortened JSON of every call. A reply that exists is never asked for again.
// Everything but the list of requests is as in study/twins/run.mjs.
import { spawn } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

const here = import.meta.dirname;
const twins = join(here, '../twins');
const AT_ONCE = 5;
const [raw] = process.argv.slice(2);
if (!raw) throw new Error('usage: run.mjs RAW | --list');

function dice(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const askForTests = (id, code, text) => `Write a thorough unit test file for this TypeScript function, using Vitest. Import the function from './${id}.ts'.
Reply with the contents of the test file only.

${code.trimEnd()}

${text}`;

const handouts = JSON.parse(readFileSync(join(here, 'handouts.json'), 'utf8'));
const jobs = [];
for (const p of JSON.parse(readFileSync(join(twins, 'pairs.json'), 'utf8'))) {
  if (!p.twin || !p.more_than_1_percent_off) continue;
  const name = `${p.formula}-${p.attempt}`;
  const h = handouts.find((x) => x.formula === p.formula);
  for (const text of ['equation', 'answer'])
    for (const part of ['own', 'twin']) {
      const prompt = askForTests(p.formula, readFileSync(join(twins, 'pairs', part, p.model, `${name}.ts`), 'utf8'), h[text]);
      for (const n of [1, 2, 3]) jobs.push({ file: `${text}/${part}/${p.model}/${name}.${n}`, model: p.model, prompt });
    }
}
const roll = dice(20261226);
for (let i = jobs.length - 1; i > 0; i--) {
  const j = Math.floor(roll() * (i + 1));
  [jobs[i], jobs[j]] = [jobs[j], jobs[i]];
}
const replyOf = (job) => join(here, 'replies', `${job.file}.reply.txt`);
const blockedOf = (job) => join(here, 'replies', `${job.file}.blocked.txt`);
const open = jobs.filter((job) => !existsSync(replyOf(job)) && !existsSync(blockedOf(job)));
console.log(`${jobs.length} calls, ${open.length} still to make`);
if (raw === '--list') {
  for (const text of ['equation', 'answer']) console.log(`\n--- ${text}\n${jobs.find((j) => j.file.startsWith(text)).prompt}`);
  process.exit();
}

/** The request numbers belong to the account and are left out. */
const withoutIds = (text) => `${text.split('\n').filter((l) => l && !/^(Request|Message) ID/.test(l)).join('\n')}\n`;

/** One call. Gives the reply, or throws with the reason if no reply came back. */
async function call({ model, file, prompt }, attempt) {
  const cwd = mkdtempSync(join(tmpdir(), 'empty-'));
  const flags = ['--safe-mode', '--tools', '', '--strict-mcp-config', '--no-chrome', '--no-session-persistence'];
  const child = spawn('claude', ['-p', ...flags, '--model', model, '--output-format', 'json'], { cwd });
  let out = '';
  let err = '';
  child.stdout.on('data', (d) => (out += d));
  child.stderr.on('data', (d) => (err += d));
  child.stdin.end(prompt);
  await new Promise((done) => child.on('close', done));
  rmSync(cwd, { recursive: true, force: true });
  const kept = join(resolve(raw), `${file}${attempt > 1 ? `.call-${attempt}` : ''}.json`);
  mkdirSync(dirname(kept), { recursive: true });
  writeFileSync(kept, out);
  let r;
  try {
    r = JSON.parse(out);
  } catch {
    throw new Error(`no JSON: ${err.slice(0, 200)}`);
  }
  if (r.stop_reason === 'refusal') throw Object.assign(new Error('blocked'), { blocked: withoutIds(r.result) });
  if (r.is_error || r.subtype !== 'success' || !r.result) throw new Error(`${r.subtype} ${r.api_error_status} ${String(r.result).slice(0, 200)}`);
  // Claude Code also makes a tiny call to claude-haiku-5-5 for itself, so the names alone do not say who answered: the model that was
  // asked must have written at least as many tokens as the answer has.
  if (!(r.modelUsage[model]?.outputTokens >= r.usage.output_tokens)) throw new Error(`answered by ${Object.keys(r.modelUsage)}`);
  return r.result;
}

let done = 0;
let stopped = false;
const work = async () => {
  for (let job = open.shift(); job && !stopped; job = open.shift()) {
    for (let attempt = 1; ; attempt++) {
      try {
        const reply = await call(job, attempt);
        mkdirSync(dirname(replyOf(job)), { recursive: true });
        writeFileSync(replyOf(job), reply);
        console.log(`${++done} ${job.file} ${reply.length} characters`);
        break;
      } catch (e) {
        if (e.blocked) {
          mkdirSync(dirname(blockedOf(job)), { recursive: true });
          writeFileSync(blockedOf(job), e.blocked);
          console.log(`${job.file} BLOCKED by the provider's safeguard, not repeated`);
          break;
        }
        // Only calls that brought back no reply come here. They are listed, and repeated at most four times.
        const line = `${new Date().toISOString()} ${job.file} ${job.model} call ${attempt}: ${e.message.replaceAll('\n', ' ')}\n`;
        appendFileSync(join(resolve(raw), 'technical-failures.txt'), line);
        console.log(line);
        if (attempt === 5) stopped = true;
        if (stopped) break;
        await new Promise((go) => setTimeout(go, 20_000 * attempt));
      }
    }
  }
};
await Promise.all(Array.from({ length: AT_ONCE }, work));
console.log(stopped ? 'STOPPED after five failed calls in a row for one reply' : 'every call has a reply or was blocked');
