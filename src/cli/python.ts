/** Hands Python checks to `python/known_answer.py`, which runs them and plants mistakes in Python code. */
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import type { Value } from '../core/check.ts';
import type { DeclaredCheck, PythonCall } from '../core/list.ts';
import { type Measurement, type Row, tally } from '../core/measure.ts';
import { Unusable } from './unusable.ts';
import type { PlainResult } from './worker.ts';

const SCRIPT = fileURLToPath(
  new URL(
    import.meta.url.endsWith('.ts') ? '../../python/known_answer.py' : '../python/known_answer.py',
    import.meta.url,
  ),
);

export type PythonCheck = Omit<DeclaredCheck, 'run'> & { run: PythonCall };

/** Python writes numbers that JSON cannot hold as these words. */
const WORDS: Record<string, number> = {
  NaN: Number.NaN,
  Infinity: Number.POSITIVE_INFINITY,
  '-Infinity': Number.NEGATIVE_INFINITY,
};

/** The Python to use: the one a person names, else the usual one. */
export const interpreter = () => process.env.KNOWN_ANSWER_PYTHON || 'python3';

/** Asks the Python side one question and reads the last line it prints, which is JSON. */
async function ask(command: string, list: object, folder: string, options: string[] = []): Promise<unknown> {
  const { promise, resolve, reject } = Promise.withResolvers<unknown>();
  const python = interpreter();
  const child = spawn(python, ['-B', SCRIPT, command, '-', '--folder', folder, '--rows', ...options], {
    cwd: folder,
    stdio: ['pipe', 'pipe', 'pipe'],
    env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
  });
  let out = '';
  let complaint = '';
  child.stdout.setEncoding('utf8').on('data', (t: string) => {
    out += t;
  });
  child.stderr.setEncoding('utf8').on('data', (t: string) => {
    complaint = (complaint + t).slice(-4000);
  });
  child.on('error', (e: NodeJS.ErrnoException) =>
    reject(
      new Unusable(
        e.code === 'ENOENT'
          ? `This list has Python checks, and no Python was found (looked for "${python}"). Install Python 3.9 or later, or set KNOWN_ANSWER_PYTHON to its path.`
          : e.message,
      ),
    ),
  );
  child.on('close', (code) => {
    if (code === 0) {
      try {
        return resolve(JSON.parse(out));
      } catch {
        return reject(
          new Unusable(`Python gave an answer that could not be read: ${out.trim().slice(0, 200)}`),
        );
      }
    }
    reject(new Unusable(complaint.trim() || `Python ended with exit code ${code}.`));
  });
  child.stdin.on('error', () => {});
  child.stdin.end(JSON.stringify(list));
  return promise;
}

const asList = (checks: readonly PythonCheck[], code: readonly string[]) => ({
  knownAnswers: 1,
  code,
  groups: [{ id: 'python', title: 'Python', about: '', checks }],
});

/** Runs the checks in one Python process. */
export async function runPython(checks: readonly PythonCheck[], folder: string): Promise<PlainResult[]> {
  const { results } = (await ask('run', asList(checks, []), folder)) as { results: PlainResult[] };
  return results.map((r) => ({ ...r, actual: real(r.actual, checks.find((c) => c.id === r.id)?.expected) }));
}

/** "NaN" is a number unless the list expects a word. */
const real = (actual: Value | undefined, expected: Value | undefined): Value | undefined =>
  typeof actual === 'string' && actual in WORDS && typeof expected !== 'string' ? WORDS[actual] : actual;

/** Plants mistakes in the Python files. */
export async function plantPython(
  checks: readonly PythonCheck[],
  code: readonly string[],
  folder: string,
  options: { max: number; seed: number },
): Promise<{ measurement: Measurement; differing: string[] }> {
  const answer = (await ask('plant', asList(checks, code), folder, [
    '--max',
    String(options.max),
    '--seed',
    String(options.seed),
  ])) as { planned: number; setAsideAsText: number; differing: string[]; rows: Row[] };
  return {
    measurement: tally(answer.rows, answer.planned, answer.setAsideAsText),
    differing: answer.differing,
  };
}
