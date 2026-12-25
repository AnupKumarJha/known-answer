"""Recomputes the numbers of RESULTS.json from results.csv, without the scoring program.

    python3 -I study/keep-red/check.py

The averages are exact. The intervals are drawn with another random generator, 40,000 times, so they may differ in the second decimal.
"""
import csv
import json
import random
from collections import defaultdict
from fractions import Fraction as F
from pathlib import Path

HERE = Path(__file__).resolve().parent
rows = list(csv.DictReader(open(HERE / 'results.csv', encoding='utf-8')))
said = json.loads((HERE / 'RESULTS.json').read_text('utf-8'))
dice = random.Random(7)
ok = True


def same(what, ours, theirs, tolerance=0.0001):
    global ok
    good = len(ours) == len(theirs) and all(abs(float(a) - float(b)) <= tolerance for a, b in zip(ours, theirs))
    ok &= good
    print(f"{'same     ' if good else 'DIFFERENT'} {what}: {[round(float(x), 4) for x in ours]} here, {list(theirs)} in RESULTS.json")


pair = defaultdict(dict)
for r in rows:
    pair[(r['formula'], r['code_by'], r['attempt'], r['by'])][r['arm']] = r
assert len(rows) == 240 and len(pair) == 120 and all(set(p) == {'answer', 'red'} for p in pair.values())
# The marks once more from the counts of tests, not from the columns that the program filled in.
for r in rows:
    wrong_only, both, correct_only = (int(r[k] or 0) for k in ('fail_on_wrong_only', 'fail_on_both', 'fail_on_correct_only'))
    assert (r['noticed'] == 'yes') == (wrong_only > 0), r
    assert (r['clean'] == 'yes') == (wrong_only > 0 and both == correct_only == 0), r
    assert (r['silent'] == 'yes') == (int(r['tests'] or 0) > 0 and wrong_only == both == 0), r

for name, keep in (('all', lambda k: True), ('tests_by_the_model_that_wrote_the_function', lambda k: k[3] == 'own'), ('tests_by_claude_haiku', lambda k: k[3] == 'haiku')):
    some = {k: p for k, p in pair.items() if keep(k)}
    s = said if name == 'all' else said[name]
    for arm in ('answer', 'red'):
        c = (said['all'] if name == 'all' else s)[arm]
        marks = ('noticed', 'clean', 'silent')
        same(f'{name}, {arm}', [len(some)] + [sum(p[arm][m] == 'yes' for p in some.values()) for m in marks] + [sum(bool(p[arm]['switched_off']) for p in some.values())],
             [c['files']] + [c[m] for m in marks] + [c['switched_off']])
    for mark in ('noticed', 'clean'):
        per = defaultdict(list)
        for k, p in some.items():
            per[k[0]].append((p['red'][mark] == 'yes') - (p['answer'][mark] == 'yes'))
        means = [F(sum(v), len(v)) for v in per.values()]
        assert len(means) == 14
        same(f'{name}, {mark}, red less answer', (sum(means) / 14,), (s[mark]['red_less_answer'],))
        got = sorted(sum(dice.choices([float(m) for m in means], k=14)) / 14 for _ in range(40_000))
        same(f'{name}, {mark}, interval', (got[1000], got[39_000]), s[mark]['interval_95'], 0.02)
print('\nALL THE SAME' if ok else '\nSOMETHING DIFFERS')
