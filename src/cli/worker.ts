/**
 * The thread that runs the code under test, so that a mistake which hangs or eats all memory takes down this thread and
 * not the tool. It announces each mistake before planting it: if it dies, the other side knows which one did it.
 */
import { parentPort, workerData } from 'node:worker_threads';
import { type Check, type Result, runCheck, type Value } from '../core/check.ts';
import { type Baseline, CannotMeasure, measureBaseline, plantOne, type Row } from '../core/measure.ts';
import type { Mistake } from '../core/mistakes.ts';
import { Switch } from '../core/switch.ts';
import { answersAt, benchOf, type Program } from './program.ts';

export type Task =
  | { do: 'run'; from: number }
  | { do: 'answers' }
  | { do: 'baseline' }
  | { do: 'plant'; baseline: Baseline; mistakes: Mistake[]; from: number };

export type PlainResult = Omit<Result, 'check'> & {
  id: string;
  /** It was stopped for taking too long, so it must not be started where nothing can stop it. */
  neverEnded?: true;
};
export type Message =
  /** About to run: if nothing follows within the time allowed, this is what did not end. */
  | { is: 'checking'; id: string; seconds?: number }
  | { is: 'result'; result: PlainResult }
  | { is: 'answers'; answers: Value[] }
  | { is: 'baseline'; baseline: Baseline; ms: number }
  | { is: 'start'; index: number }
  | { is: 'row'; row: Row }
  | { is: 'done' }
  | { is: 'refused'; message: string; cannotMeasure: boolean };

const { program, task } = workerData as { program: Program; task: Task };
const say = (message: Message) => parentPort?.postMessage(message);
const now = () => performance.now();
const checking = ({ id, seconds }: Check) => say({ is: 'checking', id, seconds });

async function work(): Promise<void> {
  if (task.do === 'answers')
    return say({
      is: 'answers',
      answers: await answersAt(program, new Switch(program.sites.length), (id) =>
        say({ is: 'checking', id }),
      ),
    });
  const bench = benchOf(program);
  if (task.do === 'run') {
    for (const check of (await bench.load(new Switch(program.sites.length))).slice(task.from)) {
      checking(check);
      const { check: _, actual, ...rest } = await runCheck(check, now);
      // Only plain values travel between threads.
      const plain = ['number', 'string', 'boolean'].includes(typeof actual) ? actual : String(actual);
      say({
        is: 'result',
        result: { id: check.id, actual: rest.verdict === 'error' ? undefined : plain, ...rest },
      });
    }
  } else if (task.do === 'baseline') {
    const start = now();
    say({ is: 'baseline', baseline: await measureBaseline(bench, checking), ms: now() - start });
  } else {
    for (let index = task.from; index < task.mistakes.length; index++) {
      say({ is: 'start', index });
      say({ is: 'row', row: await plantOne(bench, task.baseline, task.mistakes[index] as Mistake) });
    }
  }
  say({ is: 'done' });
}

work().catch((e: unknown) => {
  const message = e instanceof Error ? e.message : String(e);
  say({ is: 'refused', message, cannotMeasure: e instanceof CannotMeasure });
});
