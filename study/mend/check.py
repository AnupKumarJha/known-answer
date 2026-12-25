"""Recounts the experiment without score.mjs: the correct functions written again in Python from the documents' equations, the classes from
values.json, the counts, the averages by formula and the intervals (another random generator).

    python3 study/mend/check.py
"""
import csv
import json
import math
import random
from collections import Counter, defaultdict
from pathlib import Path

HERE = Path(__file__).parent
inputs = json.loads((HERE / 'inputs.json').read_text())
kept = json.loads((HERE / 'values.json').read_text())
table = list(csv.DictReader(open(HERE / 'results.csv', encoding='utf-8')))
published = json.loads((HERE / 'RESULTS.json').read_text())
rad = math.radians

RIGHT = {
    'douglas-fir-bark-volume': lambda d, h: 0.000031886237 * d**1.21260513951 * h**1.978577263767,
    'douglas-fir-bark-weight': lambda d, h: 0.009106538193 * d**1.437894424586 * h**1.336514272981,
    'saturated-vapor-pressure': lambda t: ((164.8 + t) / 157) ** 8,
    'dew-point-temperature': lambda e: 157 * e**0.125 - 164.8,
    'soil-erodibility-factor': lambda silt, sand, om, s, p: (2.1e-4 * (silt * (silt + sand)) ** 1.14 * (12 - om) + 3.25 * (s - 2) + 2.5 * (p - 3)) / 100,
    'aerated-liquid-mass-transfer': lambda j, hp, t, o, a, d: 8.22e-9 * j * hp * 1.024 ** (t - 20) * o * 1e6 * 18 / a * math.sqrt(d / 2.4e-5),
    'aerated-gas-mass-transfer': lambda re, p, sc, fr, da, d: 1.35e-7 * re**1.42 * p**0.4 * sc**0.5 * fr**-0.21 * da * 29 / d,
    'carbon-bed-system-pressure-drop': lambda t, v: t * (0.03679 * v + 1.107e-4 * v * v) + 1,
    'riprap-median-weight': lambda w, h, c: w * (h / (1.45 * c ** (1 / 6) * (w / 1000 - 1))) ** 3,
    'riprap-wave-runup': lambda h, t, c: 0.956 * h / (0.398 + c * math.sqrt(h * 2 * math.pi / (9.8 * t * t))),
    'seasonal-snow-density': lambda t, w: 0.152 - 0.0031 * t + 0.019 * w,
    'coastal-upwelling-index': lambda lat, n, v, d: 0.01 * 0.00122 * 0.0013 * (51.479 * v) ** 2 / (2 * 0.000072921 * math.sin(rad(lat))) * math.cos(rad(d + 270 - n)),
    'dermal-water-limit': lambda da, fa, k, tau, t: da / (2 * fa * k * math.sqrt(6 * tau * t / math.pi)),
    'minnesota-peak-flow': lambda a, p: 10 ** (2.446 + 0.519 * math.log10(a) + 0.003 * p),
    'wisconsin-peak-flow': lambda a, o, w: 10 ** (2.31 + 0.757 * math.log10(a) - 0.63 * math.log10(o + 1) - 0.0174 * w),
}
problems = []
for name, x in inputs.items():
    for o in x['others']:
        if abs(RIGHT[name](*o['inputs']) / o['answer'] - 1) > 1e-9:
            problems.append(f'{name} {o}: the correct function differs')
    if abs(RIGHT[name](*x['printed']['inputs']) / x['printed']['answer'] - 1) > 0.01:
        problems.append(f'{name}: the printed example is missed')


def kind(row):
    after, before = row['after'], row['before']
    if not isinstance(after, list) or after[0] is None:
        return 'no function'
    same = lambda a, b: a == b or (a is not None and b is not None and a and b and abs(a / b - 1) < 1e-9)
    if all(same(a, b) for a, b in zip(after, before)):
        return 'left as it was'
    x = inputs[row['formula']]
    if abs(after[0] / x['printed']['answer'] - 1) > 0.01:
        return 'still wrong'
    given = [(a, RIGHT[row['formula']](*o['inputs'])) for a, o in zip(after[1:], x['others']) if a is not None]
    return 'right' if len(given) >= 10 and all(abs(a / b - 1) <= 0.01 for a, b in given) else 'example only'


mine = {(r['arm'], r['formula'], r['model'], str(r['attempt'])): kind(r) for r in kept}
theirs = {(r['arm'], r['formula'], r['model'], r['attempt']): r['class'] for r in table}
if mine != theirs:
    problems += [f'{k}: {mine.get(k)} here, {theirs.get(k)} in results.csv' for k in sorted(set(mine) | set(theirs)) if mine.get(k) != theirs.get(k)]
for arm in ('plain', 'careful'):
    count = Counter(v for k, v in mine.items() if k[0] == arm)
    if {k: v for k, v in published['counts'][arm].items() if v} != dict(count):
        problems.append(f'{arm}: {dict(count)}')
    print(arm, dict(count))

per = {arm: defaultdict(list) for arm in ('plain', 'careful')}
for (arm, formula, model, attempt), v in mine.items():
    other = 'careful' if arm == 'plain' else 'plain'
    if (other, formula, model, attempt) in mine:
        per[arm][formula].append(v)
names = sorted(per['plain'])
share = lambda values, what: sum(v == what for v in values) / len(values)
meets = lambda values: [v for v in values if v in ('right', 'example only')]
measures = {
    'right_plain': lambda f: share(per['plain'][f], 'right'),
    'right_careful': lambda f: share(per['careful'][f], 'right'),
    'example_only_plain': lambda f: share(per['plain'][f], 'example only'),
    'example_only_careful': lambda f: share(per['careful'][f], 'example only'),
    'wrong_elsewhere_among_those_that_meet_plain': lambda f: share(meets(per['plain'][f]), 'example only') if meets(per['plain'][f]) else None,
    'wrong_elsewhere_among_those_that_meet_careful': lambda f: share(meets(per['careful'][f]), 'example only') if meets(per['careful'][f]) else None,
    'fewer_example_only_with_the_careful_request': lambda f: share(per['plain'][f], 'example only') - share(per['careful'][f], 'example only'),
    'right_careful_less_plain': lambda f: share(per['careful'][f], 'right') - share(per['plain'][f], 'right'),
}
dice = random.Random(7)
for name, measure in measures.items():
    each = [x for x in map(measure, names) if x is not None]
    mean = sum(each) / len(each)
    drawn = sorted(sum(dice.choices(each, k=len(each))) / len(each) for _ in range(10_000))
    p = published['by_formula_mean'][name]
    if abs(mean - p['mean']) > 1e-9 or abs(drawn[250] - p['low']) > 0.03 or abs(drawn[9750] - p['high']) > 0.03:
        problems.append(f'{name}: {mean:.4f} [{drawn[250]:.3f} to {drawn[9750]:.3f}], published {p}')
    print(f'{name}: {100 * mean:.0f} [{100 * drawn[250]:.0f} to {100 * drawn[9750]:.0f}], {len(each)} formulas')
print('ALL THE SAME' if not problems else '\n'.join(problems))
raise SystemExit(bool(problems))
