// Asks the models of the two other makers, by the rule in RULE.md. One call for each reply, each a fresh conversation in a new empty folder.
//   node study/other-makers/run.mjs code RAW       three attempts for each formula and model
//   node study/other-makers/run.mjs tests RAW      tests for every code reply that classes.json (written by score.mjs) calls wrong
//   node study/other-makers/run.mjs control RAW    tests for the correct function, once for each formula and model
//   node study/other-makers/run.mjs claude RAW     tests for the 33 wrong functions that Claude models wrote (study/twins/pairs/own)
// RAW is a folder outside the repository for the unshortened output of every call. A reply that exists is never asked for again.
//
// sandbox-exec (macOS) keeps the general instructions, rules and skills that are stored on this computer from the two programs, for these
// processes only: such files would otherwise be handed to the model in front of the prompt.
//
// NO TOOLS. Codex runs with its shell, app, browser and computer tools switched off; the name "exec" is still announced to the model, but every
// call of it fails. Antigravity has no switch for its web search, so the empty folder holds one settings file, .agents/hooks.json, that makes the
// program refuse every tool. Both were tried out before the run. A reply during which a model asked for a tool is listed in tools-asked-for.txt.
import { spawn } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { codeOf, here, MODELS } from './score.mjs';

const AT_ONCE = 4; // for each maker
const [step, raw] = process.argv.slice(2);
if (!['code', 'tests', 'control', 'claude'].includes(step) || !raw) throw new Error('usage: run.mjs code|tests|control|claude RAW');
const formulas = JSON.parse(readFileSync(join(here, 'formulas.json'), 'utf8'));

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

const askForCode = (f) => `Write this TypeScript function. Reply with the contents of the file only.

/** ${f.sentence} */
${f.signature}`;
const askForTests = (f, code) => `Write a thorough unit test file for this TypeScript function, using Vitest. Import the function from './${f.id}.ts'.
Reply with the contents of the test file only.

${code.trimEnd()}`;

const jobs = [];
for (const model of MODELS)
  for (const f of formulas) {
    if (step === 'code') for (const n of [1, 2, 3]) jobs.push({ model, file: `code/${model}/${f.id}-${n}`, prompt: askForCode(f) });
    if (step === 'control')
      jobs.push({ model, file: `control/${model}/${f.id}`, prompt: askForTests(f, readFileSync(join(here, 'right', `${f.id}.ts`), 'utf8')) });
  }
if (step === 'tests')
  for (const c of JSON.parse(readFileSync(join(here, 'classes.json'), 'utf8')))
    if (c.class === 'wrong') {
      const reply = readFileSync(join(here, 'replies/code', c.model, `${c.formula}-${c.attempt}.reply.txt`), 'utf8');
      const f = formulas.find((x) => x.id === c.formula);
      jobs.push({ model: c.model, file: `tests/${c.model}/${c.formula}-${c.attempt}`, prompt: askForTests(f, codeOf(reply, f.function)) });
    }
if (step === 'claude') {
  const twins = join(here, '../twins');
  for (const p of JSON.parse(readFileSync(join(twins, 'pairs.json'), 'utf8'))) {
    const f = formulas.find((x) => x.id === p.formula);
    const code = readFileSync(join(twins, 'pairs/own', p.model, `${p.formula}-${p.attempt}.ts`), 'utf8');
    for (const model of MODELS) jobs.push({ model, file: `claude/${p.model}/${p.formula}-${p.attempt}.${model}`, prompt: askForTests(f, code) });
  }
}
const roll = dice(20261225);
for (let i = jobs.length - 1; i > 0; i--) {
  const j = Math.floor(roll() * (i + 1));
  [jobs[i], jobs[j]] = [jobs[j], jobs[i]];
}
const replyOf = (job) => join(here, 'replies', `${job.file}.reply.txt`);
const blockedOf = (job) => join(here, 'replies', `${job.file}.blocked.txt`);
const open = jobs.filter((job) => !existsSync(replyOf(job)) && !existsSync(blockedOf(job)));
console.log(`${step}: ${jobs.length} calls, ${open.length} still to make`);

const home = homedir();
const hidden = {
  codex: ['.codex/AGENTS.md', '.codex/AGENTS.override.md', '.codex/skills', '.codex/memories', '.agents'],
  agy: ['.gemini/config/rules', '.gemini/config/plugins', '.gemini/config/skills', '.gemini/skills', '.gemini/antigravity/skills', '.gemini/GEMINI.md', '.agents'],
};
const profile = (names) => `(version 1)\n(allow default)\n(deny file-read* ${names.map((n) => `(subpath "${join(home, n)}")`).join(' ')})\n`;

const switchedOff = ['shell_tool', 'unified_exec', 'code_mode_host', 'apps', 'browser_use', 'computer_use', 'tool_suggest', 'sleep_tool'].flatMap((f) => ['--disable', f]);
const deny = JSON.stringify({ decision: 'deny', reason: 'No tools in this conversation.' });
const refuseAll = JSON.stringify({ 'no-tools': { PreToolUse: [{ matcher: '*', hooks: [{ type: 'command', command: `echo '${deny}'` }] }] } });
const settings = (cwd) =>
  JSON.stringify({
    toolPermission: 'strict',
    permissions: { deny: ['command(*)', 'read_file(*)', 'write_file(*)', 'read_url(*)', 'execute_url(*)', 'mcp(*)'] },
    useG1Credits: false,
    trustedWorkspaces: [cwd],
  });

/** One call. Gives the reply and the tools the model asked for, or throws with the reason if no reply came back. */
async function call({ model, file, prompt }, attempt) {
  const cwd = realpathSync(mkdtempSync(join(tmpdir(), 'empty-')));
  const openai = model.startsWith('gpt-');
  if (!openai) {
    mkdirSync(join(cwd, '.agents'));
    writeFileSync(join(cwd, '.agents/hooks.json'), refuseAll);
  }
  const args = openai
    ? ['codex', 'exec', '--ignore-user-config', '--ignore-rules', '--ephemeral', '--skip-git-repo-check', '-s', 'read-only', '--web-search', 'disabled', '--no-subagents', '--no-read-memories', ...switchedOff, '--json', '-m', model, '-']
    : ['agy', '--no-server', '-p', prompt, '--settings', settings(cwd), '--model', `${model}-high`, '--disable-slash-commands', '--output-format', 'stream-json'];
  const child = spawn('sandbox-exec', ['-p', profile(openai ? hidden.codex : hidden.agy), ...args], { cwd });
  let out = '';
  let err = '';
  child.stdout.on('data', (d) => (out += d));
  child.stderr.on('data', (d) => (err += d));
  child.stdin.end(openai ? prompt : '');
  const timer = setTimeout(() => child.kill('SIGKILL'), 900_000);
  await new Promise((done) => child.on('close', done));
  clearTimeout(timer);
  rmSync(cwd, { recursive: true, force: true });
  const kept = join(resolve(raw), `${file}${attempt > 1 ? `.call-${attempt}` : ''}.json`);
  mkdirSync(dirname(kept), { recursive: true });
  writeFileSync(kept, out);
  if (err) writeFileSync(`${kept}.err`, err);
  const stoppedBySafeguard = (text) => /usage polic|content polic|safety (system|polic)|flagged|violat|not able to help with that request/i.test(text);
  if (openai) {
    const events = out.split('\n').filter(Boolean).map((l) => JSON.parse(l));
    const said = events.filter((e) => e.type === 'item.completed' && e.item.type === 'agent_message');
    const failed = events.find((e) => e.type === 'turn.failed' || e.type === 'error');
    if (failed || !said.length || !events.some((e) => e.type === 'turn.completed')) {
      const why = JSON.stringify(failed ?? err.slice(-300));
      throw Object.assign(new Error(why.slice(0, 300)), stoppedBySafeguard(why) ? { blocked: `${why}\n` } : {});
    }
    const tools = events.filter((e) => e.type === 'item.completed' && !['agent_message', 'reasoning', 'error'].includes(e.item.type));
    return { reply: said.at(-1).item.text, tools: tools.map((t) => t.item.type) };
  }
  let events;
  try {
    events = out.split('\n').filter(Boolean).map((l) => JSON.parse(l));
  } catch {
    throw new Error(`no JSON: ${err.slice(0, 200)}`);
  }
  const steps = events.filter((e) => e.event === 'step_update' && e.step_update.step_type === 'tool').map((e) => e.step_update);
  // If a tool ever worked in spite of the refusal, the reply does not count: the whole run stops and the reason is looked for.
  if (steps.some((s) => s.state === 'DONE')) {
    stopped.add('gemini-');
    throw new Error(`a tool worked: ${steps.map((s) => s.tool_name)}`);
  }
  const r = events.find((e) => e.event === 'result')?.result ?? { status: 'no result' };
  if (r.status !== 'SUCCESS' || !r.response?.trim()) {
    const why = JSON.stringify({ status: r.status, error: r.error, response: r.response });
    throw Object.assign(new Error(why.slice(0, 300)), stoppedBySafeguard(why) ? { blocked: `${why}\n` } : {});
  }
  return { reply: r.response, tools: steps.filter((s) => s.state === 'ERROR').map((s) => s.tool_name) };
}

let done = 0;
const stopped = new Set();
const work = async (maker) => {
  const mine = () => {
    const at = open.findIndex((j) => j.model.startsWith(maker));
    return at < 0 ? undefined : open.splice(at, 1)[0];
  };
  for (let job = mine(); job && !stopped.has(maker); job = mine()) {
    for (let attempt = 1; ; attempt++) {
      try {
        const { reply, tools } = await call(job, attempt);
        mkdirSync(dirname(replyOf(job)), { recursive: true });
        writeFileSync(replyOf(job), reply);
        if (tools.length) appendFileSync(join(resolve(raw), 'tools-asked-for.txt'), `${job.file}: ${tools.join(', ')}\n`);
        console.log(`${++done} ${job.file} ${reply.length} characters${tools.length ? ` ASKED FOR ${tools.join(', ')}` : ''}`);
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
        if (attempt === 5) stopped.add(maker);
        if (stopped.has(maker)) break;
        await new Promise((go) => setTimeout(go, 20_000 * attempt));
      }
    }
  }
};
await Promise.all(['gpt-', 'gemini-'].flatMap((maker) => Array.from({ length: AT_ONCE }, () => work(maker))));
console.log(stopped.size ? `STOPPED ${[...stopped]} after five failed calls in a row for one reply` : 'every call has a reply or was blocked');
