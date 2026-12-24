/**
 * Runs another tool's list of known answers, apart from the page. The list and the code it checks are that tool's own
 * file; the rule that decides whether an answer agrees is ours, the same for every case.
 */
import { type Group, runAll, type Verdict } from '../core/check.ts';
import { shown } from '../core/say.ts';

/** One result as plain data. The checks themselves hold functions, which cannot leave the worker. */
export interface CaseRow {
  id: string;
  claim: string;
  printed: string;
  ours: string;
  verdict: Verdict;
  why?: string;
  source: { title: string; where: string; url: string };
}
export type FromWorker =
  | { kind: 'row'; row: CaseRow; done: number; of: number }
  | { kind: 'done' }
  | { kind: 'no-load' }
  | { kind: 'no-list' };

const say = (message: FromWorker) => postMessage(message);

/** The shape is checked, because the file was written elsewhere. */
function listIn(module: { groups?: unknown }): Group[] | undefined {
  const groups = module.groups as Group[] | undefined;
  if (!Array.isArray(groups) || !groups.every((g) => Array.isArray(g?.checks))) return undefined;
  return groups.some((g) => g.checks.length > 0) ? groups : undefined;
}

addEventListener('message', async (event: MessageEvent<string>) => {
  let module: { groups?: unknown };
  try {
    module = await import(/* @vite-ignore */ event.data);
  } catch {
    return say({ kind: 'no-load' });
  }
  const groups = listIn(module);
  if (!groups) return say({ kind: 'no-list' });
  const of = groups.reduce((n, g) => n + g.checks.length, 0);
  let done = 0;
  await runAll(groups, ({ check, verdict, actual, error }) => {
    const { title, where, url } = check.source;
    const row: CaseRow = {
      id: check.id,
      claim: check.claim,
      printed: check.printed ?? String(check.expected),
      ours: error ?? shown(actual, check.printed, check.expected),
      verdict,
      why: check.knownDifference,
      source: { title, where, url },
    };
    say({ kind: 'row', row, done: ++done, of });
  });
  say({ kind: 'done' });
});
