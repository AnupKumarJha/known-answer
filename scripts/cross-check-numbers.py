"""Second opinions for the numbers that cross-check-numbers.mjs sends. The largest relative difference of each kind is printed."""
import itertools
import json
import math
import statistics
import sys
from fractions import Fraction

import scipy
from scipy import stats

data = json.load(sys.stdin)


def off(ours, theirs):
    return 0 if ours == theirs else abs(ours - theirs) / max(abs(theirs), 1e-300)


def wilson(x, n, confidence):
    ci = stats.binomtest(x, n).proportion_ci(confidence, method='wilson')
    return ci.low, ci.high


def paired(e, f, g, h):
    """Newcombe's method 10 written a second time, from SciPy's Wilson limits."""
    n = e + f + g + h
    p1, p2 = Fraction(e + f, n), Fraction(e + g, n)
    (l1, u1), (l2, u2) = wilson(e + f, n, 0.95), wilson(e + g, n, 0.95)
    margins = (e + f) * (g + h) * (e + g) * (f + h)
    top = e * h - f * g
    if top > 0:
        top = max(top - n / 2, 0)
    phi = top / math.sqrt(margins) if margins else 0
    a, b, c, d = float(p1) - l1, u2 - float(p2), u1 - float(p1), float(p2) - l2
    delta = math.sqrt(max(0, a * a - 2 * phi * a * b + b * b))
    epsilon = math.sqrt(max(0, c * c - 2 * phi * c * d + d * d))
    return float(p1 - p2), float(p1 - p2) - delta, float(p1 - p2) + epsilon


def flips(values):
    total = abs(sum(values))
    sums = [abs(sum(s * v for s, v in zip(signs, values))) for signs in itertools.product((1, -1), repeat=len(values))]
    return sum(s >= total for s in sums) / len(sums)


worst = {
    'normal quantile, relative': max(off(z, stats.norm.ppf(p) if p < 0.5 else stats.norm.isf(1 - p)) for p, z in data['normal'] if p != 0.5),
    't quantile, relative': max(off(t, stats.t.ppf(p, df) if p < 0.5 else stats.t.isf(1 - p, df)) for p, df, t in data['t']),
    'Wilson limits, absolute': max(abs(a - b) for x, n, c, *ours in data['wilson'] for a, b in zip(ours, wilson(x, n, c))),
    'paired difference and limits, absolute': max(abs(a - b) for e, f, g, h, *ours in data['paired'] for a, b in zip(ours, paired(e, f, g, h))),
    'sign-flip share, absolute': max(abs(p - flips(v)) for v, p in data['flips']),
    'mean, relative (exact fractions)': max(off(m, float(statistics.mean(map(Fraction, v)))) for v, m, _ in data['spread']),
    'standard deviation, relative (exact fractions)': max(off(s, math.sqrt(statistics.variance(map(Fraction, v)))) for v, _, s in data['spread']),
}
print('SciPy %s' % scipy.__version__)
for (name, value), cases in zip(worst.items(), ('normal', 't', 'wilson', 'paired', 'flips', 'spread', 'spread')):
    print('%-48s %5d random inputs, largest difference %.1e' % (name, len(data[cases]), value))
sys.exit(1 if max(worst.values()) > 1e-9 else 0)
