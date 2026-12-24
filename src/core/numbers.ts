/**
 * The statistics this project relies on, written from the formulas in the sources named beside each function and
 * checked against printed tables in src/proof/checks.ts.
 */

export type Interval = readonly [low: number, high: number];

/** Counts of planted mistakes by which of two lists noticed them. Newcombe calls them e, f, g and h. */
export interface PairedCounts {
  both: number;
  onlyFirst: number;
  onlySecond: number;
  neither: number;
}

const EPSILON = Number.EPSILON;
const TINY = 1e-300;

const isProbability = (p: number) => p > 0 && p < 1;
const need = (ok: boolean, message: string) => {
  if (!ok) throw new RangeError(message);
};

/** Complementary error function for x >= 0. NIST DLMF 7.6.2 (series) and 7.9.2 (continued fraction). */
function erfc(x: number): number {
  if (x < 2) {
    let term = x;
    let sum = x;
    for (let n = 1; term > sum * EPSILON; n++) {
      term *= (2 * x * x) / (2 * n + 1);
      sum += term;
    }
    return 1 - (2 / Math.sqrt(Math.PI)) * Math.exp(-x * x) * sum;
  }
  // Modified Lentz evaluation of 2x / (2x^2 + 1 - 1*2 / (2x^2 + 5 - 3*4 / (2x^2 + 9 - ...))).
  const start = 2 * x * x + 1;
  let value = start;
  let c = start;
  let d = 0;
  for (let n = 1; n < 500; n++) {
    const a = -(2 * n - 1) * (2 * n);
    const b = start + 4 * n;
    d = 1 / (b + a * d);
    c = b + a / c;
    value *= c * d;
    if (Math.abs(c * d - 1) < EPSILON) break;
  }
  return ((2 * x) / value) * (Math.exp(-x * x) / Math.sqrt(Math.PI));
}

/** Finds x >= 0 where a falling function equals `target`, by doubling and then halving a bracket. */
function solveFalling(f: (x: number) => number, target: number): number {
  let low = 0;
  let high = 1;
  while (f(high) > target && high < 1e300) {
    low = high;
    high *= 2;
  }
  for (;;) {
    const middle = low + (high - low) / 2;
    if (middle <= low || middle >= high) return middle;
    if (f(middle) > target) low = middle;
    else high = middle;
  }
}

/** The point of the standard normal curve with probability `p` below it. */
export function normalQuantile(p: number): number {
  need(isProbability(p), 'A probability must lie between 0 and 1.');
  const tail = Math.min(p, 1 - p);
  if (tail === 0.5) return 0;
  // Bisection to the last bit costs about 60 evaluations and cannot diverge, so no Newton step is needed after it.
  const z = solveFalling((x) => erfc(x / Math.SQRT2) / 2, tail);
  return p < 0.5 ? -z : z;
}

/** What the Stirling series adds to its leading terms, DLMF 5.11.1. Good to the last bit from x = 15 on. */
function stirling(x: number): number {
  const s = 1 / (x * x);
  return (1 / 12 - s * (1 / 360 - s * (1 / 1260 - s * (1 / 1680 - s / 1188)))) / x;
}

/** Natural logarithm of the gamma function: the Stirling series after shifting x above 15. */
function logGamma(x: number): number {
  let shift = 0;
  let y = x;
  while (y < 15) shift += Math.log(y++);
  return (y - 0.5) * Math.log(y) - y + Math.log(2 * Math.PI) / 2 + stirling(y) - shift;
}

/**
 * Minus the logarithm of the beta function. For large arguments the logarithms of the gamma function nearly cancel and
 * take digits with them (six at 300,000 degrees of freedom), so their difference is written out by hand.
 */
function minusLogBeta(a: number, b: number): number {
  const [small, large] = a < b ? [a, b] : [b, a];
  const difference =
    large < 15
      ? logGamma(a + b) - logGamma(large)
      : small * Math.log(large) +
        (large + small - 0.5) * Math.log1p(small / large) -
        small +
        stirling(large + small) -
        stirling(large);
  return difference - logGamma(small);
}

/** Regularised incomplete beta function I_x(a, b), with `rest` = 1 - x. Continued fraction DLMF 8.17.22. */
function incompleteBeta(x: number, rest: number, a: number, b: number): number {
  if (x <= 0) return 0;
  if (rest <= 0) return 1;
  // The fraction converges fast only below the mean, so use I_x(a, b) = 1 - I_{1-x}(b, a) above it.
  if (x > (a + 1) / (a + b + 2)) return 1 - incompleteBeta(rest, x, b, a);
  // Of x and `rest` only the smaller one has all its digits.
  const [logX, logRest] = x < rest ? [Math.log(x), Math.log1p(-x)] : [Math.log1p(-rest), Math.log(rest)];
  const front = Math.exp(minusLogBeta(a, b) + a * logX + b * logRest);
  const safe = (v: number) => (Math.abs(v) < TINY ? TINY : v);
  let c = 1;
  let d = 1 / safe(1 - ((a + b) * x) / (a + 1));
  let value = d;
  for (let m = 1; m < 100_000; m++) {
    const even = (m * (b - m) * x) / ((a + 2 * m - 1) * (a + 2 * m));
    const odd = (-(a + m) * (a + b + m) * x) / ((a + 2 * m) * (a + 2 * m + 1));
    let step = 1;
    for (const term of [even, odd]) {
      d = 1 / safe(1 + term * d);
      c = safe(1 + term / c);
      step = c * d;
      value *= step;
    }
    if (Math.abs(step - 1) < EPSILON) break;
  }
  return (front * value) / a;
}

/** The point of Student's t distribution with probability `p` below it. */
export function tQuantile(p: number, degreesOfFreedom: number): number {
  need(isProbability(p), 'A probability must lie between 0 and 1.');
  need(degreesOfFreedom > 0, 'Degrees of freedom must be above 0.');
  const tail = Math.min(p, 1 - p);
  if (tail === 0.5) return 0;
  const df = degreesOfFreedom;
  const above = (t: number) => incompleteBeta(df / (df + t * t), (t * t) / (df + t * t), df / 2, 0.5) / 2;
  const t = solveFalling(above, tail);
  return p < 0.5 ? -t : t;
}

const zFor = (confidence: number, sides: 1 | 2) => {
  need(isProbability(confidence), 'Confidence must lie between 0 and 1, for example 0.95.');
  return -normalQuantile((1 - confidence) / sides);
};

/**
 * Wilson's score interval for a share (Wilson 1927; as printed in the NIST/SEMATECH e-Handbook, 7.2.4.1).
 * With no trials nothing is known, so the answer is 0 to 1. `sides: 1` gives the two one-sided limits.
 */
export function wilson(successes: number, trials: number, confidence = 0.95, sides: 1 | 2 = 2): Interval {
  need(
    Number.isInteger(successes) && Number.isInteger(trials) && successes >= 0 && successes <= trials,
    'Give whole numbers, with successes between 0 and trials.',
  );
  const z = zFor(confidence, sides);
  if (trials === 0) return [0, 1];
  const p = successes / trials;
  const zz = (z * z) / trials;
  const centre = (p + zz / 2) / (1 + zz);
  const half = (z * Math.sqrt((p * (1 - p)) / trials + zz / (4 * trials))) / (1 + zz);
  // At 0 and at all of them the limit is exactly 0 or 1; the formula alone leaves a rounding error there.
  return [successes === 0 ? 0 : centre - half, successes === trials ? 1 : centre + half];
}

/**
 * Difference between two shares measured on the same items, first minus second, with Newcombe's interval
 * (Statistics in Medicine 17:2635-2650, 1998, method 10: Wilson limits joined with a corrected correlation).
 */
export function pairedDifference(
  counts: PairedCounts,
  confidence = 0.95,
): { difference: number; interval: Interval } {
  const { both: e, onlyFirst: f, onlySecond: g, neither: h } = counts;
  need(
    [e, f, g, h].every((x) => Number.isInteger(x) && x >= 0),
    'Counts must be whole numbers, 0 or more.',
  );
  const n = e + f + g + h;
  if (n === 0) return { difference: 0, interval: [-1, 1] };
  const [low1, high1] = wilson(e + f, n, confidence);
  const [low2, high2] = wilson(e + g, n, confidence);
  const p1 = (e + f) / n;
  const p2 = (e + g) / n;
  const margins = (e + f) * (g + h) * (e + g) * (f + h);
  const cross = e * h - f * g;
  const phi = margins === 0 ? 0 : (cross > 0 ? Math.max(cross - n / 2, 0) : cross) / Math.sqrt(margins);
  const join = (x: number, y: number) => Math.sqrt(Math.max(0, x * x - 2 * phi * x * y + y * y));
  const difference = (f - g) / n;
  return {
    difference,
    interval: [difference - join(p1 - low1, high2 - p2), difference + join(high1 - p1, p2 - low2)],
  };
}

/**
 * Fisher's exact test for paired differences: every pattern of signs (The Design of Experiments, section 21).
 * Counts patterns whose sum is larger than, or equal to, the size of the observed sum, and the two-sided share.
 */
export function signFlip(differences: readonly number[]): {
  patterns: number;
  larger: number;
  equal: number;
  twoSided: number;
} {
  const n = differences.length;
  need(n > 0 && n <= 20, 'Give between 1 and 20 differences: 21 would need more than two million patterns.');
  need(
    differences.every((d) => Number.isFinite(d)),
    'Every difference must be a number.',
  );
  const size = differences.map(Math.abs);
  const observed = Math.abs(differences.reduce((a, b) => a + b, 0));
  // Whole numbers add up exactly. Decimals do not, so sums closer than one part in 10^12 are the same sum.
  const same = size.every(Number.isInteger) ? 0 : 1e-12 * size.reduce((a, b) => a + b, 0);
  const patterns = 2 ** n;
  const sign = new Int8Array(n).fill(1);
  let sum = size.reduce((a, b) => a + b, 0);
  let larger = 0;
  let equal = 0;
  for (let k = 1; ; k++) {
    if (Math.abs(sum - observed) <= same) equal++;
    else if (sum > observed) larger++;
    if (k === patterns) break;
    // Gray code: consecutive patterns differ in one sign, the lowest set bit of k.
    const flip = 31 - Math.clz32(k & -k);
    sign[flip] = -(sign[flip] as number);
    sum += 2 * (sign[flip] as number) * (size[flip] as number);
  }
  return { patterns, larger, equal, twoSided: observed <= same ? 1 : (2 * (larger + equal)) / patterns };
}

/** Arithmetic mean in two passes, so the rounding of the first pass is corrected by the second. */
export function mean(values: readonly number[]): number {
  need(values.length > 0, 'A mean needs at least one value.');
  const first = values.reduce((a, b) => a + b, 0) / values.length;
  return first + values.reduce((a, x) => a + (x - first), 0) / values.length;
}

/**
 * Sample standard deviation (divisor n - 1), by the corrected two-pass sum of squares. The one-pass textbook formula
 * (sum of squares minus the square of the sum) gives 0.107 instead of 0.1 on NIST's NumAcc3 and NaN on NumAcc4.
 */
export function standardDeviation(values: readonly number[]): number {
  need(values.length > 1, 'A standard deviation needs at least two values.');
  const m = mean(values);
  let squares = 0;
  let drift = 0;
  for (const x of values) {
    squares += (x - m) ** 2;
    drift += x - m;
  }
  return Math.sqrt((squares - (drift * drift) / values.length) / (values.length - 1));
}

/** Mean of a small sample with its t statistic (against zero) and Student's t interval. */
export function meanInterval(
  values: readonly number[],
  confidence = 0.95,
): { mean: number; t: number; interval: Interval } {
  need(isProbability(confidence), 'Confidence must lie between 0 and 1, for example 0.95.');
  const m = mean(values);
  const error = standardDeviation(values) / Math.sqrt(values.length);
  const half = -tQuantile((1 - confidence) / 2, values.length - 1) * error;
  return { mean: m, t: m / error, interval: [m - half, m + half] };
}
