/** Runs a check that is a command: any program that prints a number. The arguments never pass through a shell. */
import { spawn } from 'node:child_process';
import type { Value } from '../core/check.ts';
import type { CommandCall } from '../core/list.ts';
import { parseNumber } from '../core/width.ts';

const MOST_OUTPUT = 10_000_000;

/** The program ran and said no. Not being there, or never ending, is something else. */
class Declined extends Error {}

function output(call: CommandCall, folder: string): Promise<string> {
  const { promise, resolve, reject } = Promise.withResolvers<string>();
  const [program = '', ...args] = call.command;
  const seconds = call.seconds ?? 60;
  const child = spawn(program, args, { cwd: folder, stdio: ['pipe', 'pipe', 'pipe'], shell: false });
  let out = '';
  let complaint = '';
  const stop = (message: string) => {
    child.kill('SIGKILL');
    reject(new Error(message));
  };
  const timer = setTimeout(
    () =>
      stop(
        `${program} was still running after ${seconds} seconds, so it was stopped. Allow it more with "seconds".`,
      ),
    seconds * 1000,
  );
  child.stdout.setEncoding('utf8').on('data', (t: string) => {
    out += t;
    if (out.length > MOST_OUTPUT)
      stop(`${program} printed more than 10 million characters, so it was stopped.`);
  });
  child.stderr.setEncoding('utf8').on('data', (t: string) => {
    complaint = (complaint + t).slice(-2000);
  });
  child.on('error', (e: NodeJS.ErrnoException) => {
    clearTimeout(timer);
    reject(
      new Error(
        e.code === 'ENOENT'
          ? `The program "${program}" was not found. Is it installed, and spelled as you would type it?`
          : e.message,
      ),
    );
  });
  child.on('close', (code) => {
    clearTimeout(timer);
    if (code === 0) resolve(out);
    else {
      const last = complaint.trim().split(/\r?\n/).at(-1);
      reject(new Declined(`${program} ended with exit code ${code}${last ? `: ${last}` : ''}.`));
    }
  });
  // A program that does not read its input closes the pipe, which is no fault of the check.
  child.stdin.on('error', () => {});
  child.stdin.end(call.stdin ?? '');
  return promise;
}

const NUMBER =
  /(?<![\w.,])[+\-\u2212]?(?:\d[\d,]*\.?\d*|\.\d+)(?:[ed][+-]?\d+)?(?![\w,]|\.\d)|\b(?:nan|na|inf(?:inity)?)\b/giu;

/** Finds the one number in a program's output, or the one that `find` captures. */
export function numberIn(text: string, find?: string): Value {
  let found: string;
  if (find) {
    const m = new RegExp(find, 'mu').exec(text);
    if (!m) throw new Error(`"find" matched nothing in the output: ${excerpt(text)}`);
    found = m[1] ?? '';
  } else {
    const all = text.match(NUMBER) ?? [];
    if (all.length > 1)
      throw new Error(
        `The output holds ${all.length} numbers (${all.slice(0, 4).join(', ')}${all.length > 4 ? ', ...' : ''}). Say which one is meant with "find".`,
      );
    found = all[0] ?? text;
  }
  const parsed = parseNumber(found);
  if (!parsed.ok) throw new Error(parsed.why);
  return parsed.value;
}

const excerpt = (text: string) => {
  const t = text.trim().replace(/\s+/g, ' ');
  return t ? `"${t.slice(0, 80)}${t.length > 80 ? '...' : ''}"` : 'it was empty.';
};

/** A command declines by ending with an exit code other than 0, by printing NaN or NA, or by printing no number. */
async function declines(call: CommandCall, folder: string): Promise<Value> {
  let text: string;
  try {
    text = (await output(call, folder)).replace(/^\uFEFF/, '');
  } catch (e) {
    if (e instanceof Declined) return 'refuses';
    throw e;
  }
  if (!call.find && text.trim() && !text.match(NUMBER)) return 'refuses';
  const answer = numberIn(text, call.find);
  return Number.isNaN(answer) ? 'refuses' : answer;
}

/** The answer a command prints. When the list expects text, the captured or whole output is the answer. */
export async function runCommand(call: CommandCall, expected: Value, folder: string): Promise<Value> {
  if (expected === 'refuses') return declines(call, folder);
  const text = (await output(call, folder)).replace(/^\uFEFF/, '');
  if (typeof expected === 'number') return numberIn(text, call.find);
  const m = call.find ? new RegExp(call.find, 'mu').exec(text) : null;
  if (call.find && !m) throw new Error(`"find" matched nothing in the output: ${excerpt(text)}`);
  const answer = (m ? (m[1] ?? '') : text).trim();
  if (typeof expected === 'string') return answer;
  if (/^(true|yes|1)$/i.test(answer)) return true;
  if (/^(false|no|0)$/i.test(answer)) return false;
  throw new Error(`The output is neither true nor false: ${excerpt(answer)}`);
}
