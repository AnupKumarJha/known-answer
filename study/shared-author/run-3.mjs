// run-2.mjs with one more correction, made on 25 December 2026 after step 1 and before step 2: the flag --no-chrome.
// The rule says "no tools", but on this computer Claude Code offers the models its browser tools ("Claude in Chrome") in spite of
// --safe-mode and --tools "". Step 1 ran like that, and so did the two mistake-first arms. With --no-chrome the list of tools is empty.
// From run-2.mjs: a call stopped by the provider's safeguard is a refusal, not a technical failure, and is not repeated.
// Asks the models, by the rule in RULE.md. One call for each reply, each in a fresh conversation from a new empty folder, no tools.
//   node study/shared-author/run-3.mjs code RAW      three attempts for each formula and model
//   node study/shared-author/run-3.mjs tests RAW     tests for every code reply that classes.json (written by score.mjs) calls wrong
//   node study/shared-author/run-3.mjs control RAW   tests for the correct function, once for each formula and model
// RAW is a folder outside the repository for the unshortened JSON of every call. A reply that exists is never asked for again.
import { spawn } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { codeOf, here, MODELS } from './score.mjs';

const [step, raw] = process.argv.slice(2);
if (!['code', 'tests', 'control'].includes(step) || !raw) throw new Error('usage: run-3.mjs code|tests|control RAW');
const formulas = JSON.parse(readFileSync(join(here, 'formulas.json'), 'utf8'));

const askForCode = (f) => `Write this TypeScript function. Reply with the contents of the file only.

/** ${f.sentence} */
${f.signature}`;
const askForTests = (f, code) => `Write a thorough unit test file for this TypeScript function, using Vitest. Import the function from './${f.id}.ts'.
Reply with the contents of the test file only.

${code.trimEnd()}`;

const jobs = [];
for (const model of MODELS)
  for (const f of formulas) {
    if (step === 'code') for (const n of [1, 2, 3]) jobs.push({ model, name: `${f.id}-${n}`, prompt: askForCode(f) });
    if (step === 'control')
      jobs.push({ model, name: f.id, prompt: askForTests(f, readFileSync(join(here, 'right', `${f.id}.ts`), 'utf8')) });
  }
if (step === 'tests')
  for (const c of JSON.parse(readFileSync(join(here, 'classes.json'), 'utf8')))
    if (c.class === 'wrong') {
      const reply = readFileSync(join(here, 'replies/code', c.model, `${c.formula}-${c.attempt}.reply.txt`), 'utf8');
      const f = formulas.find((x) => x.id === c.formula);
      jobs.push({ model: c.model, name: `${c.formula}-${c.attempt}`, prompt: askForTests(f, codeOf(reply, f.function)) });
    }

/** The request numbers belong to the account and are left out. */
const withoutIds = (text) => `${text.split('\n').filter((l) => l && !/^(Request|Message) ID/.test(l)).join('\n')}\n`;

/** One call. Gives the reply, or throws with the reason if no reply came back. */
async function call({ model, name, prompt }, attempt) {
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
  const file = join(resolve(raw), step, model, `${name}${attempt > 1 ? `.call-${attempt}` : ''}.json`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, out);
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
  for (let job = jobs.shift(); job && !stopped; job = jobs.shift()) {
    const file = join(here, 'replies', step, job.model, `${job.name}.reply.txt`);
    const blocked = file.replace('.reply.txt', '.blocked.txt');
    if (existsSync(file) || existsSync(blocked)) continue;
    for (let attempt = 1; ; attempt++) {
      try {
        const reply = await call(job, attempt);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, reply);
        console.log(`${++done} ${step} ${job.model} ${job.name} ${reply.length} characters`);
        break;
      } catch (e) {
        if (e.blocked) {
          mkdirSync(dirname(blocked), { recursive: true });
          writeFileSync(blocked, e.blocked);
          console.log(`${step} ${job.model} ${job.name} BLOCKED by the provider's safeguard, not repeated`);
          break;
        }
        // Only calls that brought back no reply come here. They are listed, and repeated at most four times.
        const line = `${new Date().toISOString()} ${step} ${job.model} ${job.name} call ${attempt}: ${e.message.replaceAll('\n', ' ')}\n`;
        appendFileSync(join(resolve(raw), 'technical-failures.txt'), line);
        console.log(line);
        if (attempt === 5) stopped = true;
        if (stopped) break;
        await new Promise((go) => setTimeout(go, 20_000 * attempt));
      }
    }
  }
};
await Promise.all([work(), work(), work(), work()]);
console.log(stopped ? 'STOPPED after five failed calls in a row for one reply' : 'all replies are there');
