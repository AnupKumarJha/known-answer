"""Recomputes the main numbers of RESULTS.json from the two results.csv files, without using score.mjs.

    python3 -I study/open-book/check.py

The intervals here are not drawn at random: all 7^7 = 823,543 ways to draw seven formulas with replacement are counted.
"""
import csv
import json
from collections import Counter, defaultdict
from fractions import Fraction as F
from math import factorial
from pathlib import Path

HERE = Path(__file__).resolve().parent
rows = list(csv.DictReader(open(HERE / 'results.csv', encoding='utf-8')))
twins = [r for r in csv.DictReader(open(HERE.parent / 'twins/results.csv', encoding='utf-8')) if r['part'] in ('own', 'twin')]
results = json.loads((HERE / 'RESULTS.json').read_text('utf-8'))


def by_function(some):
    out = defaultdict(list)
    for r in some:
        out[(r['part'], r['formula'], r['author'], r['attempt'])].append(r['noticed'] == 'yes')
    return out


def interval(values):
    """2.5% and 97.5% points of the mean over every possible draw of n values with replacement."""
    n, ways = len(values), Counter()

    def go(i, left, total, count):
        if i == n - 1:
            ways[total + left * values[i]] += count // factorial(left)
            return
        for k in range(left + 1):
            go(i + 1, left - k, total + k * values[i], count // factorial(k))

    go(0, n, F(0), factorial(n))
    seen, low, high = 0, None, None
    for mean in sorted(ways):
        seen += ways[mean]
        if low is None and seen >= F(25, 1000) * n**n:
            low = mean / n
        if high is None and seen >= F(975, 1000) * n**n:
            high = mean / n
    return float(low), float(high)


ok = True


def same(what, ours, theirs, tolerance=0.0006):
    global ok
    good = abs(float(ours) - theirs) <= tolerance
    ok &= good
    print(f"{'same     ' if good else 'DIFFERENT'} {what}: {float(ours):.4f} here, {theirs} in RESULTS.json")


before = by_function(twins)
for text in ('equation', 'answer'):
    mine = by_function(r for r in rows if r['text'] == text)
    said = results[text]
    same(f'{text}: files', sum(map(len, mine.values())), said['all']['files'], 0)
    same(f'{text}: files that notice', sum(map(sum, mine.values())), said['all']['noticed'], 0)
    for name, parts in (('main_result', ('own', 'twin')), ('own_alone', ('own',)), ('twin_alone', ('twin',))):
        per = defaultdict(list)
        for key, marks in mine.items():
            if key[0] in parts:
                per[key[1]].append(F(sum(marks), len(marks)) - F(sum(before[key]), len(before[key])))
        means = [sum(v) / len(v) for v in per.values()]
        same(f'{text}, {name}: more than without', sum(means) / len(means), said[name]['more_than_without'])
        low, high = interval(means)
        near = abs(low - said[name]['interval_95'][0]) < 0.03 and abs(high - said[name]['interval_95'][1]) < 0.03
        ok &= near
        print(f"{'near     ' if near else 'FAR APART'} interval from every possible draw: {low:.4f} to {high:.4f}; drawn at random in RESULTS.json: {said[name]['interval_95']}")
print('ALL THE SAME' if ok else 'SOMETHING DIFFERS')
raise SystemExit(0 if ok else 1)
