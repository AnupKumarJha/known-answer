"""Recomputes the main numbers of RESULTS.json from results.csv, without using score.mjs.

    python3 -I study/twins/check.py

The interval here is not drawn at random: all 7^7 = 823,543 ways to draw seven formulas with replacement are counted.
"""
import csv
import json
import os
from collections import Counter, defaultdict
from fractions import Fraction as F
from math import factorial

HERE = os.path.dirname(os.path.abspath(__file__))
rows = list(csv.DictReader(open(os.path.join(HERE, 'results.csv'), encoding='utf-8')))
results = json.load(open(os.path.join(HERE, 'RESULTS.json'), encoding='utf-8'))


def pairs(column, big_only, author=None):
    """{(formula, author, attempt): {'own': [0, 1, 1], 'twin': [...]}} for pairs that have both halves."""
    out = defaultdict(lambda: {'own': [], 'twin': []})
    for r in rows:
        if r['part'] == 'other' or (author and r['author'] != author):
            continue
        if big_only and r['more_than_1_percent_off'] != 'yes':
            continue
        out[(r['formula'], r['author'], r['attempt'])][r['part']].append(r[column] == 'yes')
    return {k: v for k, v in out.items() if v['own'] and v['twin']}


def by_formula(p):
    out = defaultdict(list)
    for (formula, _, _), v in p.items():
        out[formula].append(F(sum(v['twin']), len(v['twin'])) - F(sum(v['own']), len(v['own'])))
    return {k: sum(v) / len(v) for k, v in out.items()}


def every_draw(values):
    """The mean of every possible draw of n values with replacement, with its number of ways."""
    n, ways = len(values), Counter()

    def go(i, left, total, count):
        if i == n - 1:
            ways[total + left * values[i]] += count // factorial(left)
            return
        for k in range(left + 1):
            go(i + 1, left - k, total + k * values[i], count // factorial(k))

    # factorial(n) is divided step by step by the factorials of the counts, which keeps whole numbers
    go(0, n, F(0), factorial(n))
    assert sum(ways.values()) == n**n
    return ways, n


def interval(values):
    ways, n = every_draw(values)
    total, seen, low, high = n**n, 0, None, None
    for mean in sorted(ways):
        seen += ways[mean]
        if low is None and seen >= F(25, 1000) * total:
            low = mean / n
        if high is None and seen >= F(975, 1000) * total:
            high = mean / n
    return float(low), float(high)


ok = True


def same(what, ours, theirs, tolerance=0.0006):
    global ok
    good = abs(float(ours) - theirs) <= tolerance
    ok &= good
    print(f"{'same     ' if good else 'DIFFERENT'} {what}: {float(ours):.4f} here, {theirs} in RESULTS.json")


p = pairs('noticed', True)
f = by_formula(p)
main = results['main_result']
same('pairs', len(p), main['pairs'], 0)
same('formulas', len(f), main['formulas'], 0)
for part in ('own', 'twin'):
    same(f'{part}: files that notice', sum(sum(v[part]) for v in p.values()), main[part]['yes'], 0)
    same(f'{part}: files', sum(len(v[part]) for v in p.values()), main[part]['files'], 0)
same('twin less own', sum(f.values()) / len(f), main['twin_less_own'])
low, high = interval(list(f.values()))
print(f'interval from every possible draw: {low:.4f} to {high:.4f}; drawn at random in RESULTS.json: {main["interval_95"]}')
ok &= abs(low - main['interval_95'][0]) < 0.03 and abs(high - main['interval_95'][1]) < 0.03
for model, r in results['additions']['noticed_by_model'].items():
    q = pairs('noticed', True, model)
    same(f'{model}: own', sum(sum(v['own']) for v in q.values()), r['own']['yes'], 0)
    same(f'{model}: twin', sum(sum(v['twin']) for v in q.values()), r['twin']['yes'], 0)
for reader, r in results['another_model_reads_the_own_mistakes'].items():
    q = [x for x in rows if x['part'] == 'other' and x['reader'] == reader]
    same(f'{reader} reads the others: noticed', sum(x['noticed'] == 'yes' for x in q), r['noticed'], 0)
    b = [x for x in q if x['more_than_1_percent_off'] == 'yes']
    same(f'{reader} reads the others, more than 1% off: noticed', sum(x['noticed'] == 'yes' for x in b), r['more_than_1_percent_off']['noticed'], 0)
print('ALL THE SAME' if ok else 'SOMETHING DIFFERS')
raise SystemExit(0 if ok else 1)
