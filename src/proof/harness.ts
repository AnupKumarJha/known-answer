/**
 * The proof harness. The same list of checks runs in three places: the test suite, the command line
 * (`npm run proof`) and the Proof page in a visitor's own browser. What you see on the page is what CI runs.
 * The rules live in src/core/check.ts; this file adds the two things the core must not have, a clock and a pause.
 */
import {
  type Check,
  runAll as coreRunAll,
  runCheck as coreRunCheck,
  type Group,
  type Result,
} from '../core/check.ts';

export type { Check, Group, Result, Source, Summary, Verdict } from '../core/check.ts';
export { summarise } from '../core/check.ts';

const now = () => (typeof performance === 'undefined' ? 0 : performance.now());

export const runCheck = (check: Check): Promise<Result> => coreRunCheck(check, now);

/** Runs every check in order, reporting each result as it lands. Yields so a browser can paint between checks. */
export function runAll(groups: Group[], onResult?: (r: Result, group: Group) => void): Promise<Result[]> {
  const report =
    onResult &&
    (async (r: Result, g: Group) => {
      onResult(r, g);
      await new Promise((done) => setTimeout(done, 0));
    });
  return coreRunAll(groups, report, now);
}

/** Structural mistakes in the check list itself. The test suite asserts this is empty. */
export function lintChecks(groups: Group[]): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const g of groups) {
    for (const c of g.checks) {
      if (seen.has(c.id)) problems.push(`duplicate id ${c.id}`);
      seen.add(c.id);
      if (!/^https?:\/\//.test(c.source.url)) problems.push(`${c.id}: source needs a URL`);
      if (!c.source.where.trim()) problems.push(`${c.id}: say where in the source the value is printed`);
      if ((c.tolerance ?? 0) > 0 && !c.toleranceReason) problems.push(`${c.id}: tolerance without a reason`);
      if (typeof c.expected === 'number' && !Number.isFinite(c.expected))
        problems.push(`${c.id}: expected is not finite`);
    }
  }
  return problems;
}
