// Asks the models, by the rule in RULE.md. One call for each reply, each a fresh conversation in a new empty folder, no tools.
//   node study/keep-red/run.mjs claude|gpt|gemini RAW     all calls to that maker's models that have no reply yet, in the shuffled order
//   node study/keep-red/run.mjs --list                    shows how many calls there are, and one request of each arm
// RAW is a folder outside the repository for the unshortened output of every call. A reply that exists is never asked for again.
// The calls themselves are made as in study/open-book/run.mjs (Claude) and study/other-makers/run.mjs (the others; see there for the switches).
import { spawn } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { codeOf } from '../other-makers/score.mjs';

const here = import.meta.dirname;
const makers = join(here, '../other-makers');
const HAIKU = 'claude-haiku-5-5';
const AT_ONCE = 4;
const [maker, raw] = process.argv.slice(2);
if (maker !== '--list' && (!['claude', 'gpt', 'gemini'].includes(maker) || !raw)) throw new Error('usage: run.mjs claude|gpt|gemini RAW | --list');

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

const { functions, answers, instruction } = JSON.parse(readFileSync(join(here, 'handouts.json'), 'utf8'));
const formulas = JSON.parse(readFileSync(join(makers, 'formulas.json'), 'utf8'));
const askForTests = (id, code, text) => `Write a thorough unit test file for this TypeScript function, using Vitest. Import the function from './${id}.ts'.
Reply with the contents of the test file only.

${code.trimEnd()}

${text}`;

const blocks = functions.flatMap((c) => {
  const f = formulas.find((x) => x.id === c.formula);
  const code = codeOf(readFileSync(join(makers, 'replies/code', c.model, `${c.formula}-${c.attempt}.reply.txt`), 'utf8'), f.function);
  return ['own', 'haiku'].map((by) =>
    ['answer', 'red'].map((arm) => ({
      file: `${arm}/${by}/${c.model}/${c.formula}-${c.attempt}`,
      model: by === 'own' ? c.model : HAIKU,
      prompt: askForTests(c.formula, code, arm === 'red' ? `${answers[c.formula]}\n\n${instruction}` : answers[c.formula]),
    })),
  );
});
const roll = dice(20261227);
for (let i = blocks.length - 1; i > 0; i--) {
  const j = Math.floor(roll() * (i + 1));
  [blocks[i], blocks[j]] = [blocks[j], blocks[i]];
}
for (const b of blocks) if (roll() < 0.5) b.reverse();
const jobs = blocks.flat();
const replyOf = (job) => join(here, 'replies', `${job.file}.reply.txt`);
const blockedOf = (job) => join(here, 'replies', `${job.file}.blocked.txt`);
if (maker === '--list') {
  const count = {};
  for (const j of jobs) count[j.model] = (count[j.model] ?? 0) + 1;
  console.log(`${jobs.length} calls`, count, jobs.slice(0, 4).map((j) => j.file));
  for (const arm of ['answer', 'red']) console.log(`\n--- ${arm}\n${jobs.find((j) => j.file.startsWith(arm)).prompt}`);
  process.exit();
}
const mine = jobs.filter((j) => j.model.startsWith(maker));
const open = mine.filter((job) => !existsSync(replyOf(job)) && !existsSync(blockedOf(job)));
console.log(`${maker}: ${mine.length} calls, ${open.length} still to make`);

const home = homedir();
const hidden = {
  gpt: ['.codex/AGENTS.md', '.codex/AGENTS.override.md', '.codex/skills', '.codex/memories', '.agents'],
  gemini: ['.gemini/config/rules', '.gemini/config/plugins', '.gemini/config/skills', '.gemini/skills', '.gemini/antigravity/skills', '.gemini/GEMINI.md', '.agents'],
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

let stopped = false;
/** The request numbers belong to the account and are left out. */
const withoutIds = (text) => `${text.split('\n').filter((l) => l && !/^(Request|Message) ID/.test(l)).join('\n')}\n`;
const stoppedBySafeguard = (text) => /usage polic|content polic|safety (system|polic)|flagged|violat|not able to help with that request/i.test(text);
const lines = (out, err) => {
  try {
    return out.split('\n').filter(Boolean).map((l) => JSON.parse(l));
  } catch {
    throw new Error(`no JSON: ${err.slice(0, 200)}`);
  }
};

/** What came back from each maker's program: the reply and the tools the model asked for; throws with the reason if there is no reply. */
const read = {
  claude: (out, err, model) => {
    const [r] = lines(out.replaceAll('\n', ' '), err);
    if (!r) throw new Error(`no JSON: ${err.slice(0, 200)}`);
    if (r.stop_reason === 'refusal') throw Object.assign(new Error('blocked'), { blocked: withoutIds(r.result) });
    if (r.is_error || r.subtype !== 'success' || !r.result) throw new Error(`${r.subtype} ${r.api_error_status} ${String(r.result).slice(0, 200)}`);
    // Claude Code also makes a tiny call for itself: the model that was asked must have written at least as many tokens as the answer has.
    if (!(r.modelUsage[model]?.outputTokens >= r.usage.output_tokens)) throw new Error(`answered by ${Object.keys(r.modelUsage)}`);
    return { reply: r.result, tools: [] };
  },
  gpt: (out, err) => {
    const events = lines(out, err);
    const said = events.filter((e) => e.type === 'item.completed' && e.item.type === 'agent_message');
    const failed = events.find((e) => e.type === 'turn.failed' || e.type === 'error');
    if (failed || !said.length || !events.some((e) => e.type === 'turn.completed')) {
      const why = JSON.stringify(failed ?? err.slice(-300));
      throw Object.assign(new Error(why.slice(0, 300)), stoppedBySafeguard(why) ? { blocked: `${why}\n` } : {});
    }
    const tools = events.filter((e) => e.type === 'item.completed' && !['agent_message', 'reasoning', 'error'].includes(e.item.type));
    return { reply: said.at(-1).item.text, tools: tools.map((t) => t.item.type) };
  },
  gemini: (out, err) => {
    const events = lines(out, err);
    const steps = events.filter((e) => e.event === 'step_update' && e.step_update.step_type === 'tool').map((e) => e.step_update);
    // If a tool ever worked in spite of the refusal, the reply does not count: the whole run stops and the reason is looked for.
    if (steps.some((s) => s.state === 'DONE')) {
      stopped = true;
      throw new Error(`a tool worked: ${steps.map((s) => s.tool_name)}`);
    }
    const r = events.find((e) => e.event === 'result')?.result ?? { status: 'no result' };
    if (r.status !== 'SUCCESS' || !r.response?.trim()) {
      const why = JSON.stringify({ status: r.status, error: r.error, response: r.response });
      throw Object.assign(new Error(why.slice(0, 300)), stoppedBySafeguard(why) ? { blocked: `${why}\n` } : {});
    }
    return { reply: r.response, tools: steps.filter((s) => s.state === 'ERROR').map((s) => s.tool_name) };
  },
};
const command = {
  claude: (model) => ['claude', ['-p', '--safe-mode', '--tools', '', '--strict-mcp-config', '--no-chrome', '--no-session-persistence', '--model', model, '--output-format', 'json']],
  gpt: (model) => ['sandbox-exec', ['-p', profile(hidden.gpt), 'codex', 'exec', '--ignore-user-config', '--ignore-rules', '--ephemeral', '--skip-git-repo-check', '-s', 'read-only', '--web-search', 'disabled', '--no-subagents', '--no-read-memories', ...switchedOff, '--json', '-m', model, '-']],
  gemini: (model, prompt, cwd) => ['sandbox-exec', ['-p', profile(hidden.gemini), 'agy', '--no-server', '-p', prompt, '--settings', settings(cwd), '--model', `${model}-high`, '--disable-slash-commands', '--output-format', 'stream-json']],
};

async function call({ model, file, prompt }, attempt) {
  const cwd = realpathSync(mkdtempSync(join(tmpdir(), 'empty-')));
  if (maker === 'gemini') {
    mkdirSync(join(cwd, '.agents'));
    writeFileSync(join(cwd, '.agents/hooks.json'), refuseAll);
  }
  const [program, args] = command[maker](model, prompt, cwd);
  const child = spawn(program, args, { cwd });
  let out = '';
  let err = '';
  child.stdout.on('data', (d) => (out += d));
  child.stderr.on('data', (d) => (err += d));
  child.stdin.end(maker === 'gemini' ? '' : prompt);
  const timer = setTimeout(() => child.kill('SIGKILL'), 900_000);
  await new Promise((done) => child.on('close', done));
  clearTimeout(timer);
  rmSync(cwd, { recursive: true, force: true });
  const kept = join(resolve(raw), `${file}${attempt > 1 ? `.call-${attempt}` : ''}.json`);
  mkdirSync(dirname(kept), { recursive: true });
  writeFileSync(kept, out);
  return read[maker](out, err, model);
}

let done = 0;
const work = async () => {
  for (let job = open.shift(); job && !stopped; job = open.shift()) {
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
        if (attempt === 5) stopped = true;
        if (stopped) break;
        await new Promise((go) => setTimeout(go, 20_000 * attempt));
      }
    }
  }
};
mkdirSync(resolve(raw), { recursive: true });
await Promise.all(Array.from({ length: AT_ONCE }, work));
console.log(stopped ? 'STOPPED: read the last lines above' : 'every call has a reply or was blocked');
