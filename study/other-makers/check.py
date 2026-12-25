"""Recomputes the main numbers of RESULTS.json from results.csv, readers.csv and study/twins/results.csv, without the scoring scripts.

    python3 -I study/other-makers/check.py

The averages are exact. The intervals are drawn with another random generator, 40,000 times, so they may differ in the second decimal.
"""
import csv
import json
import random
from collections import defaultdict
from fractions import Fraction as F
from pathlib import Path

HERE = Path(__file__).resolve().parent
read = lambda p: list(csv.DictReader(open(p, encoding='utf-8')))
said = json.loads((HERE / 'RESULTS.json').read_text('utf-8'))
dice = random.Random(7)
ok = True


def same(what, ours, theirs, tolerance=0.0001):
    global ok
    good = len(ours) == len(theirs) and all(abs(float(a) - float(b)) <= tolerance for a, b in zip(ours, theirs))
    ok &= good
    print(f"{'same     ' if good else 'DIFFERENT'} {what}: {[round(float(x), 4) for x in ours]} here, {theirs} in RESULTS.json")


def middle(draw, times=40_000):
    got = sorted(draw() for _ in range(times))
    return got[int(0.025 * times)], got[int(0.975 * times)]


# Part A: of the functions the four models wrote wrongly, how many did their own test file notice?
formulas = [f['id'] for f in json.loads((HERE / 'formulas.json').read_text('utf-8'))]
wrong = [r for r in read(HERE / 'results.csv') if r['kind'] == 'code' and r['class'] == 'wrong']
for mark, name in (('noticed', 'own_mistakes_noticed'), ('all_green', 'own_mistakes_all_tests_pass')):
    yes, of = defaultdict(int), defaultdict(int)
    for r in wrong:
        of[r['formula']] += 1
        yes[r['formula']] += r[mark] == 'yes'
    s = said['part_A_own_mistakes'][name]
    same(name, (sum(yes.values()), sum(of.values()), F(sum(yes.values()), sum(of.values()))), (s['count'], s['of'], s['share']))

    def draw():
        ids = dice.choices(formulas, k=len(formulas))
        return sum(yes[i] for i in ids) / max(1, sum(of[i] for i in ids))

    same(f'{name}, interval', middle(draw), s['interval_95'], 0.02)

# Part B: the four models' test files for Claude's mistakes, beside the author's own three.
author, reader = defaultdict(list), defaultdict(list)
for r in read(HERE.parent / 'twins/results.csv'):
    if r['part'] == 'own':
        author[(r['formula'], r['author'], r['attempt'])].append(r)
for r in read(HERE / 'readers.csv'):
    reader[(r['formula'], r['author'], r['attempt'])].append(r)
for name, only_far in (('noticed_all_33', False), ('noticed_more_than_1_percent_off', True)):
    per = defaultdict(list)
    keys = [k for k in reader if not only_far or reader[k][0]['more_than_1_percent_off'] == 'yes']
    share = lambda rows: F(sum(r['noticed'] == 'yes' for r in rows), len(rows))
    for k in keys:
        per[k[0]].append(share(reader[k]) - share(author[k]))
    means = {i: sum(v) / len(v) for i, v in per.items()}
    s = said['part_B_other_makers_read_claude'][name]
    count = lambda what: (sum(r['noticed'] == 'yes' for k in keys for r in what[k]), sum(len(what[k]) for k in keys))
    same(f'{name}, author', count(author), (s['author_model']['yes'], s['author_model']['files']))
    same(f'{name}, other makers', count(reader), (s['other_makers']['yes'], s['other_makers']['files']))
    same(f'{name}, difference', (sum(means.values()) / len(means),), (s['other_makers_less_author'],))

    # As the rule says, whole formulas are drawn from all 17; those without a wrong function add nothing.
    def draw():
        while not (xs := [float(means[i]) for i in dice.choices(formulas, k=len(formulas)) if i in means]):
            pass
        return sum(xs) / len(xs)

    same(f'{name}, interval', middle(draw), s['interval_95'], 0.02)
print('ALL THE SAME' if ok else 'SOMETHING DIFFERS')
raise SystemExit(0 if ok else 1)
