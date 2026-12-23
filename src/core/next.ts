/**
 * Which published value to look up next, worked out before anybody has looked it up. The unbroken code's own answer,
 * rounded as the source rounds, stands in for what the source should say.
 */
import type { Check, Value } from './check.ts';
import { answerFor } from './list.ts';

export interface Lookup {
  inputs: Record<string, Value>;
  /** Mistakes this value would notice that nothing before it does. */
  notices: number;
  /** Mistakes noticed once this value is added. */
  total: number;
}

/**
 * Greedy choice: the point that would notice the most mistakes, then the most of those left, until nothing more can be
 * noticed. Ties go to the earlier point. `noticedAt[m]` lists the points at which mistake `m` would be noticed.
 */
export function next(
  noticedAt: readonly (readonly number[])[],
  points: readonly Record<string, Value>[],
  limit = Number.POSITIVE_INFINITY,
): Lookup[] {
  const out: Lookup[] = [];
  let left = noticedAt.filter((at) => at.length > 0);
  let total = 0;
  while (left.length > 0 && out.length < limit) {
    const counts = new Uint32Array(points.length);
    for (const at of left) for (const point of at) counts[point] = (counts[point] as number) + 1;
    const best = counts.reduce((b, n, i) => (n > (counts[b] as number) ? i : b), 0);
    const notices = counts[best] as number;
    total += notices;
    out.push({ inputs: points[best] as Record<string, Value>, notices, total });
    left = left.filter((at) => !at.includes(best));
  }
  return out;
}

/** Every combination of the values on each axis, the first axis changing slowest. */
export function gridPoints(axes: Record<string, readonly Value[]>): Record<string, Value>[] {
  return Object.entries(axes).reduce<Record<string, Value>[]>(
    (points, [name, values]) => points.flatMap((p) => values.map((v) => ({ ...p, [name]: v }))),
    [{}],
  );
}

/** What a source that rounds to `step` would print for this answer. Not a number means it would print none. */
export function asPrinted(answer: Value, step: number): Value {
  if (typeof answer !== 'number') return answer;
  if (Number.isNaN(answer)) return 'refuses';
  return Number.isFinite(answer) ? Math.round(answer / step) * step : answer;
}

/** Turns a grid into checks against the code's own rounded answers, for finding places to look and for nothing else. */
export function gridChecks(
  points: readonly Record<string, Value>[],
  step: number,
  answers: readonly Value[],
  run: (inputs: Record<string, Value>) => unknown,
): Check[] {
  return points.map((inputs, i) => {
    const expected = asPrinted(answers[i] as Value, step);
    const numeric = typeof expected === 'number';
    return {
      id: String(i),
      claim: `point ${i}`,
      source: { title: 'the code itself', where: `point ${i}`, url: '' },
      expected,
      tolerance: numeric ? step / 2 : undefined,
      toleranceReason: numeric ? 'half of what the source prints' : undefined,
      inputs,
      run: () => answerFor(expected, () => run(inputs)),
    };
  });
}
