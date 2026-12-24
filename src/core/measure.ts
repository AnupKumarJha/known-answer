/**
 * Plants every mistake, one at a time, and records whether any check notices.
 * The work is split into steps with plain data between them, so a command line can run them in a worker that may have
 * to be stopped halfway: `measureBaseline`, then `plantOne` for each mistake, then `tally`.
 */
import { type Check, mistyped, runCheck, type Value } from './check.ts';
import { type Mistake, planMistakes, type Site } from './mistakes.ts';
import { type Interval, wilson } from './numbers.ts';
import { draw, Mt19937 } from './random.ts';
import { LoopLimit, Switch } from './switch.ts';

/** Seed of every random draw in this project, unless another is given. */
export const SEED = 20261224;
/** Mistakes planted at most, unless told otherwise. */
export const MAX_MISTAKES = 2000;

/** Code with a switch inside. `load` must evaluate the whole program afresh each time it is called. */
export interface Bench {
  /** Numbered from 0, in the order of the files. */
  sites: readonly Site[];
  load(ka: Switch): Check[] | Promise<Check[]>;
}

export type Outcome = 'noticed' | 'within-tolerance' | 'no-change' | 'never-run';

/** What each outcome means, in the words the reports use. */
export const OUTCOMES: Readonly<Record<Outcome, string>> = {
  noticed: 'at least one check failed, crashed or never ended',
  'within-tolerance': 'an answer moved, but stayed inside every tolerance',
  'no-change': 'the line ran and every answer stayed exactly the same',
  'never-run': 'no check reaches this place',
};

export interface Row {
  mistake: Mistake;
  outcome: Outcome;
  how?: 'differs' | 'crashed' | 'hung';
  /** Ids of the checks that noticed. Empty when the code no longer loads, or had to be stopped from outside. */
  noticedBy: string[];
}

export interface Measurement {
  rows: Row[];
  /** Mistakes that could be planted, after places holding text are set aside. */
  planned: number;
  planted: number;
  setAsideAsText: number;
  share: number;
  interval: Interval;
}

/** Why nothing can be learned from planting mistakes. The message is written for the person running the tool. */
export class CannotMeasure extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CannotMeasure';
  }
}

interface CheckBaseline {
  id: string;
  /** False for a check that already differs from its source: it cannot notice anything. */
  counts: boolean;
  actual: Value | undefined;
  ticks: number;
  /** The places this check reaches. */
  reaches: Uint8Array;
}

/** How the unbroken code behaves. Plain data, so it can be sent to another thread. */
export interface Baseline {
  checks: CheckBaseline[];
  /** Places that run while the code loads: a mistake there touches every check. */
  onLoad: Uint8Array;
  loadTicks: number;
  text: Uint8Array;
}

const allowance = (ticks: number, extra: number) => 20 * ticks + extra;
const list = (ids: string[]) => ids.slice(0, 5).join(', ') + (ids.length > 5 ? ' and others' : '');

/**
 * Runs the unbroken code twice: all checks together, then each on freshly loaded code. Both must agree.
 * `onCheck` hears which check is about to run, so that somebody outside can stop one that never ends.
 */
export async function measureBaseline(bench: Bench, onCheck?: (check: Check) => void): Promise<Baseline> {
  const size = bench.sites.length;
  const together = new Switch(size);
  let checks: Check[];
  try {
    checks = await bench.load(together);
  } catch (e) {
    throw new CannotMeasure(`The unbroken code does not load: ${(e as Error).message}`);
  }
  if (checks.length === 0)
    throw new CannotMeasure('The list has no checks, so nothing could notice a mistake.');
  for (const check of checks) {
    const wrong = mistyped(check);
    if (wrong) throw new CannotMeasure(`${check.id}: ${wrong}`);
  }
  const first = [];
  for (const check of checks) {
    onCheck?.(check);
    first.push(await runCheck(check));
  }

  const failing = first.filter((r) => r.verdict === 'fail' || r.verdict === 'error');
  if (failing.length > 0)
    throw new CannotMeasure(
      `${failing.length === 1 ? '1 check already fails' : `${failing.length} checks already fail`} (${list(failing.map((r) => r.check.id))}), so nothing can be learned from planting mistakes. ${failing.length === 1 ? 'Fix it, or explain it' : 'Fix them, or explain them'} with knownDifference and codeGives.`,
    );

  const baseline: Baseline = {
    checks: [],
    onLoad: new Uint8Array(size),
    loadTicks: 0,
    text: together.text.slice(),
  };
  const unsteady: string[] = [];
  for (let i = 0; i < checks.length; i++) {
    // Freshly loaded code, because an answer kept from an earlier check would hide what this one reaches.
    const ka = new Switch(size);
    const check = (await bench.load(ka))[i];
    baseline.onLoad = ka.seen.slice();
    baseline.loadTicks = ka.ticks;
    ka.seen.fill(0);
    ka.ticks = 0;
    const before = first[i];
    if (check) onCheck?.(check);
    const again = check && (await runCheck(check));
    if (!before || !again || again.verdict !== before.verdict || !Object.is(again.actual, before.actual))
      unsteady.push(before?.check.id ?? '?');
    ka.text.forEach((t, place) => {
      if (t) baseline.text[place] = 1;
    });
    baseline.checks.push({
      id: before?.check.id ?? '?',
      counts: before?.verdict === 'match',
      actual: before?.actual,
      ticks: ka.ticks,
      reaches: ka.seen.slice(),
    });
  }
  if (unsteady.length > 0)
    throw new CannotMeasure(
      `${unsteady.length === 1 ? 'This check gives' : 'These checks give'} a different answer each time ${unsteady.length === 1 ? 'it runs' : 'they run'} (${list(unsteady)}). Pass in the seed or the clock.`,
    );
  return baseline;
}

/** The mistakes to plant: all of them, or a seeded draw in the order of the source. */
export function chooseMistakes(
  sites: readonly Site[],
  text: Uint8Array,
  max = MAX_MISTAKES,
  seed = SEED,
): { chosen: Mistake[]; planned: number; setAsideAsText: number } {
  const all = planMistakes(sites);
  if (all.length === 0)
    throw new CannotMeasure('There is no number, sign or comparison in these files to change.');
  const planned = all.filter((m) => !text[m.site]);
  if (planned.length === 0)
    throw new CannotMeasure('Every place that could be changed holds text, so no mistake could be planted.');
  const order = planned.map((_, i) => i);
  const chosen =
    planned.length <= max
      ? planned
      : draw(order, max, new Mt19937(seed))
          .sort((a, b) => a - b)
          .map((i) => planned[i] as Mistake);
  return { chosen, planned: planned.length, setAsideAsText: all.length - planned.length };
}

/** Plants one mistake and runs the checks that reach it. */
export async function plantOne(
  bench: Bench,
  baseline: Baseline,
  mistake: Mistake,
  loopLimit = 100_000,
): Promise<Row> {
  const { site } = mistake;
  const always = baseline.onLoad[site] === 1;
  const reached = baseline.checks.flatMap((c, i) => (always || c.reaches[site] ? [i] : []));
  if (reached.length === 0) return { mistake, outcome: 'never-run', noticedBy: [] };

  const ka = new Switch(bench.sites.length, site, mistake.to);
  ka.limit = allowance(baseline.loadTicks, loopLimit);
  let checks: Check[];
  try {
    checks = await bench.load(ka);
  } catch (e) {
    return { mistake, outcome: 'noticed', how: e instanceof LoopLimit ? 'hung' : 'crashed', noticedBy: [] };
  }

  const noticedBy: string[] = [];
  let how: Row['how'];
  let moved = false;
  for (const i of reached) {
    const before = baseline.checks[i] as CheckBaseline;
    ka.ticks = 0;
    ka.limit = allowance(before.ticks, loopLimit);
    const check = checks[i];
    const result = check && (await runCheck(check));
    // The code under test may swallow the guard's error, so ask the counter and not the exception.
    const hung = ka.ticks > ka.limit;
    if (!hung && result?.verdict === 'match') {
      moved ||= !Object.is(result.actual, before.actual);
      continue;
    }
    if (!before.counts) {
      moved ||= !Object.is(result?.actual, before.actual);
      continue;
    }
    noticedBy.push(before.id);
    how ??= hung ? 'hung' : !result || result.verdict === 'error' ? 'crashed' : 'differs';
  }
  if (noticedBy.length > 0) return { mistake, outcome: 'noticed', how, noticedBy };
  return { mistake, outcome: moved ? 'within-tolerance' : 'no-change', noticedBy };
}

/** The share noticed and its 95% Wilson interval. */
export function tally(rows: Row[], planned: number, setAsideAsText: number): Measurement {
  const noticed = rows.filter((r) => r.outcome === 'noticed').length;
  return {
    rows,
    planned,
    planted: rows.length,
    setAsideAsText,
    share: noticed / rows.length,
    interval: wilson(noticed, rows.length),
  };
}

export interface MeasureOptions {
  max?: number;
  seed?: number;
  /** Loop turns allowed on top of twenty times what the unbroken code needs. */
  loopLimit?: number;
  onRow?: (row: Row, done: number, of: number) => void | Promise<void>;
}

/** Plants every mistake and reports what was noticed. Throws `CannotMeasure` when the answer would mean nothing. */
export async function measure(bench: Bench, options: MeasureOptions = {}): Promise<Measurement> {
  const baseline = await measureBaseline(bench);
  const { chosen, planned, setAsideAsText } = chooseMistakes(
    bench.sites,
    baseline.text,
    options.max,
    options.seed,
  );
  const rows: Row[] = [];
  for (const mistake of chosen) {
    const row = await plantOne(bench, baseline, mistake, options.loopLimit);
    rows.push(row);
    await options.onRow?.(row, rows.length, chosen.length);
  }
  return tally(rows, planned, setAsideAsText);
}

/** Noticed and planted, counted by any label of the mistake. */
export function countBy(
  rows: readonly Row[],
  label: (m: Mistake) => string,
): { label: string; planted: number; noticed: number }[] {
  const counts = new Map<string, { label: string; planted: number; noticed: number }>();
  for (const { mistake, outcome } of rows) {
    const key = label(mistake);
    const c = counts.get(key) ?? { label: key, planted: 0, noticed: 0 };
    c.planted++;
    if (outcome === 'noticed') c.noticed++;
    counts.set(key, c);
  }
  return [...counts.values()];
}
