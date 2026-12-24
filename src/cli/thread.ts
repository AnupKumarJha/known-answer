/** Runs a program in the worker thread and puts it back on its feet when a mistake kills it. */
import { Worker } from 'node:worker_threads';
import type { Value } from '../core/check.ts';
import {
  type Baseline,
  chooseMistakes,
  type Measurement,
  type MeasureOptions,
  type Row,
  tally,
} from '../core/measure.ts';
import type { Program } from './program.ts';
import { Unusable } from './unusable.ts';
import type { Message, PlainResult, Task } from './worker.ts';

/** Next to this file when run from source, beside the command when installed. */
const WORKER = new URL(import.meta.url.endsWith('.ts') ? './worker.ts' : './worker.js', import.meta.url);
const MEMORY_MB = 512;
/** Longest wait for one mistake, on top of twenty times what the whole unbroken list takes. */
export const PATIENCE_MS = 10_000;
/** Longest wait for one check on the unbroken code, unless it says "seconds". Also for loading the code. */
export const SECONDS = 60;

interface End {
  finished: boolean;
  why: string;
  /** What was running when it was stopped for taking too long. */
  stopped?: { id?: string; seconds: number };
}

/** Starts the thread. `finished` is true when it ended by itself, false when it died or was stopped. */
function start(
  program: Program,
  task: Task,
  onMessage: (m: Message) => void | Promise<void>,
  patience = SECONDS * 1000,
): Promise<End> {
  const { promise, resolve, reject } = Promise.withResolvers<End>();
  // Whatever the code under test prints goes nowhere: it would end up in the middle of a report.
  const worker = new Worker(WORKER, {
    workerData: { program, task },
    stdout: true,
    stderr: true,
    resourceLimits: { maxOldGenerationSizeMb: MEMORY_MB },
  });
  worker.stdout.resume();
  worker.stderr.resume();
  let timer: NodeJS.Timeout | undefined;
  let why = '';
  let stopped: End['stopped'];
  const wait = (id?: string, limit = patience) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      why = 'hung';
      stopped = { id, seconds: limit / 1000 };
      void worker.terminate();
    }, limit);
  };
  let finished = false;
  wait();
  worker.on('message', async (m: Message) => {
    if (m.is === 'checking') wait(m.id, (m.seconds ?? SECONDS) * 1000);
    else wait();
    if (m.is === 'done' || m.is === 'answers') finished = true;
    if (m.is === 'refused') {
      clearTimeout(timer);
      void worker.terminate();
      return reject(new Unusable(m.message));
    }
    try {
      await onMessage(m);
    } catch (e) {
      reject(e);
    }
    // The code under test may have left a timer or a connection open.
    if (finished) void worker.terminate();
  });
  worker.on('error', (e: Error) => {
    why ||= e.message;
  });
  worker.on('exit', () => {
    clearTimeout(timer);
    resolve({ finished, why, stopped });
  });
  return promise;
}

const stillRunning = (seconds: number) => `still running after ${seconds} seconds, so it was stopped.`;

const died = ({ why, stopped }: End) =>
  new Unusable(
    stopped
      ? `${stopped.id ? `The code of ${stopped.id} was` : 'The code did not finish loading: it was'} ${stillRunning(stopped.seconds)}`
      : `The code stopped the thread it runs in${why ? ` (${why})` : ''}, without any mistake planted. It may have run out of memory (the limit is ${MEMORY_MB} MB) or called process.exit.`,
  );

/** Runs every check once. One that never ends is stopped and named, and the others still run. */
export async function runProgram(program: Program): Promise<PlainResult[]> {
  const results: PlainResult[] = [];
  for (;;) {
    const end = await start(program, { do: 'run', from: results.length }, (m) => {
      if (m.is === 'result') results.push(m.result);
    });
    if (end.finished) return results;
    if (end.stopped?.id === undefined) throw died(end);
    const { id, seconds } = end.stopped;
    results.push({
      id,
      verdict: 'error',
      error: `The code was ${stillRunning(seconds)} Allow it more with "seconds".`,
      neverEnded: true,
      ms: seconds * 1000,
    });
  }
}

/** What the unbroken code answers at every point of the grid. */
export async function gridAnswers(program: Program): Promise<Value[]> {
  let answers: Value[] = [];
  const end = await start(program, { do: 'answers' }, (m) => {
    if (m.is === 'answers') answers = m.answers;
  });
  if (!end.finished) throw died(end);
  return answers;
}

/** Plants mistakes one at a time. Same answer as `measure`, and it survives mistakes that kill the thread. */
export async function measureProgram(
  program: Program,
  options: MeasureOptions & { patience?: number } = {},
): Promise<{ measurement: Measurement; baseline: Baseline }> {
  let baseline: Baseline | undefined;
  let usual = 0;
  const first = await start(program, { do: 'baseline' }, (m) => {
    if (m.is === 'baseline') [baseline, usual] = [m.baseline, m.ms];
  });
  if (!first.finished || !baseline) throw died(first);
  const { chosen, planned, setAsideAsText } = chooseMistakes(
    program.sites,
    baseline.text,
    options.max,
    options.seed,
  );
  const patience = (options.patience ?? PATIENCE_MS) + 20 * usual;
  const rows: Row[] = [];
  const add = async (row: Row) => {
    rows.push(row);
    await options.onRow?.(row, rows.length, chosen.length);
  };
  while (rows.length < chosen.length) {
    const task: Task = { do: 'plant', baseline, mistakes: chosen, from: rows.length };
    let current = -1;
    const end = await start(
      program,
      task,
      (m) => {
        if (m.is === 'start') current = m.index;
        if (m.is === 'row') return add(m.row);
      },
      patience,
    );
    if (end.finished) break;
    const mistake = chosen[rows.length];
    if (current !== rows.length || !mistake) throw died(end);
    await add({ mistake, outcome: 'noticed', how: end.why === 'hung' ? 'hung' : 'crashed', noticedBy: [] });
  }
  return { measurement: tally(rows, planned, setAsideAsText), baseline };
}
