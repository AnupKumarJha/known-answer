// The statistics against SciPy on random inputs. Needs a build and Python with SciPy:
//   node scripts/cross-check-numbers.mjs | uv run --with scipy python scripts/cross-check-numbers.py
import {
  Mt19937,
  mean,
  normalQuantile,
  pairedDifference,
  signFlip,
  standardDeviation,
  tQuantile,
  wilson,
} from '../lib/index.js';

const random = new Mt19937(20261224);
const unit = () => (random.next32() + 0.5) / 2 ** 32;
const times = (n, f) => Array.from({ length: n }, f);
/** A probability that is sometimes very close to 0 or 1. */
const probability = () => {
  const p = 10 ** (-12 * unit() ** 2) * unit();
  return random.below(2) ? p : 1 - p;
};

process.stdout.write(
  JSON.stringify({
    normal: times(5000, () => {
      const p = probability();
      return [p, normalQuantile(p)];
    }),
    t: times(5000, () => {
      const [p, df] = [probability(), random.below(3) ? 1 + random.below(60) : 10 ** (6 * unit() - 0.3)];
      return [p, df, tQuantile(p, df)];
    }),
    wilson: times(5000, () => {
      const n = 1 + random.below(10 ** (1 + random.below(6)));
      const [x, confidence] = [random.below(n + 1), 0.5 + 0.499 * unit()];
      return [x, n, confidence, ...wilson(x, n, confidence)];
    }),
    paired: times(5000, () => {
      const [e, f, g, h] = times(4, () => random.below(random.below(3) ? 60 : 4));
      const total = e + f + g + h;
      if (total === 0)
        return [
          1,
          0,
          0,
          0,
          0,
          ...pairedDifference({ both: 1, onlyFirst: 0, onlySecond: 0, neither: 0 }).interval,
        ];
      const r = pairedDifference({ both: e, onlyFirst: f, onlySecond: g, neither: h });
      return [e, f, g, h, r.difference, ...r.interval];
    }),
    flips: times(200, () => {
      const values = times(2 + random.below(9), () => random.below(41) - 20);
      return [values, signFlip(values).twoSided];
    }),
    spread: times(2000, () => {
      const [centre, scale] = [10 ** (12 * unit()), 10 ** (8 * unit() - 6)];
      const values = times(2 + random.below(200), () => centre + scale * (unit() - 0.5));
      return [values, mean(values), standardDeviation(values)];
    }),
  }),
);
