/**
 * The shared format: a list of known answers, and the rule that decides whether the code agrees with one.
 * Version 1 is the format nine sister projects already use, with two optional fields added (`printed`, `inputs`).
 */

export type Value = number | string | boolean;

export interface Source {
  /** Human title of the publication, standard or dataset. */
  title: string;
  /** Where in it the expected value is printed: page, table, example or record number. */
  where: string;
  url: string;
}

export interface Check {
  /** Stable id, for example "fao56-ex17". Never reused for a different check. */
  id: string;
  /** One sentence a layperson can follow. */
  claim: string;
  source: Source;
  /** The published value. */
  expected: Value;
  /** Largest accepted absolute difference for numeric checks. Zero means exact. */
  tolerance?: number;
  /** Why the tolerance is what it is, for example "the source rounds to one decimal". Required when tolerance > 0. */
  toleranceReason?: string;
  unit?: string;
  /** Known, explained disagreement with the source. Reported as "differs", never hidden, and does not fail the run. */
  knownDifference?: string;
  /** Runs the real library code and returns the value to compare. */
  run: () => Value | Promise<Value>;
  /** The value exactly as printed, for example "2.50" or "6.674 30(15)e-11". Lets the linter see the source's rounding. */
  printed?: string;
  /** What went in, by name. Lets the linter see checks that all sit at one place. */
  inputs?: Record<string, Value>;
}

export interface Group {
  id: string;
  title: string;
  /** What this group establishes and why it matters to a user. */
  about: string;
  checks: Check[];
}

export type Verdict = 'match' | 'differs' | 'fail' | 'error';

export interface Result {
  check: Check;
  verdict: Verdict;
  actual?: Value;
  difference?: number;
  error?: string;
  ms: number;
}

export interface Summary {
  total: number;
  match: number;
  differs: number;
  fail: number;
  error: number;
}

/**
 * The hair of slack the format allows for binary floating point, so that 0.1 + 0.2 style noise at the exact edge is
 * not a failure. It is absolute for small numbers, so any expected value near 1e-12 matches zero: the linter's rule
 * `too-small-to-tell` exists because of this line. It cannot change without disagreeing with every list already written.
 */
export const slack = (expected: number): number => 1e-12 * Math.max(1, Math.abs(expected));

/** Whether an answer agrees with a check's published value. */
export function agrees(check: Pick<Check, 'expected' | 'tolerance'>, actual: unknown): boolean {
  if (typeof check.expected !== 'number' || typeof actual !== 'number') return actual === check.expected;
  return (
    Number.isFinite(actual) &&
    Math.abs(actual - check.expected) <= (check.tolerance ?? 0) + slack(check.expected)
  );
}

/** Runs one check. Pass a clock to have it timed; without one `ms` is 0. */
export async function runCheck(check: Check, now: () => number = () => 0): Promise<Result> {
  const start = now();
  try {
    const actual = await check.run();
    const ms = now() - start;
    const ok = agrees(check, actual);
    const numeric = typeof check.expected === 'number' && typeof actual === 'number';
    return {
      check,
      verdict: ok ? 'match' : check.knownDifference ? 'differs' : 'fail',
      actual,
      difference: numeric ? Math.abs((actual as number) - (check.expected as number)) : undefined,
      ms,
    };
  } catch (e) {
    return { check, verdict: 'error', error: e instanceof Error ? e.message : String(e), ms: now() - start };
  }
}

/** Runs every check in order, reporting each result as it lands and waiting for `onResult` if it returns a promise. */
export async function runAll(
  groups: Group[],
  onResult?: (r: Result, g: Group) => void | Promise<void>,
  now?: () => number,
): Promise<Result[]> {
  const out: Result[] = [];
  for (const group of groups) {
    for (const check of group.checks) {
      const result = await runCheck(check, now);
      out.push(result);
      await onResult?.(result, group);
    }
  }
  return out;
}

/** Counts the verdicts. */
export function summarise(results: Result[]): Summary {
  const s: Summary = { total: results.length, match: 0, differs: 0, fail: 0, error: 0 };
  for (const r of results) s[r.verdict]++;
  return s;
}
