"""Added after the scores were known: does a model notice a mistake in a formula because it can write the formula itself?

    python3 -I study/other-makers/known.py

"Has written it" means: at least one of the model's three attempts at this formula was right (classes.json here and in study/shared-author).
Counted are all test files that a model wrote for a wrong function of ANOTHER model: 66 by Claude models (study/twins, part "other") and 132
by the models of the two other makers (readers.csv).
"""
import csv
import json
from collections import defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
read = lambda p: list(csv.DictReader(open(p, encoding='utf-8')))
wrote = set()
for folder in (HERE, HERE.parent / 'shared-author'):
    wrote |= {(c['model'], c['formula']) for c in json.loads((folder / 'classes.json').read_text('utf-8')) if c['class'] == 'right'}
files = [r for r in read(HERE.parent / 'twins/results.csv') if r['part'] == 'other'] + read(HERE / 'readers.csv')
about = {r['reply']: r['about'] for r in json.loads((HERE / 'noticed.json').read_text('utf-8'))}
count = defaultdict(lambda: [0, 0, 0])
for r in files:
    can = 'has written it' if (r['reader'], r['formula']) in wrote else 'never wrote it'
    other = about.get(f"claude/{r['author']}/{r['formula']}-{r['attempt']}.{r['reader']}", 'the formula') != 'the formula'
    for who in (r['reader'], 'all seven models'):
        c = count[(who, can)]
        c[1] += 1
        if r['noticed'] == 'yes':
            c[0] += 1
            c[2] += other
print(f"{'reader':20}{'has written the formula':>26}{'never wrote it':>20}")
for who in [*sorted({r['reader'] for r in files}), 'all seven models']:
    a, b = count[(who, 'has written it')], count[(who, 'never wrote it')]
    print(f"{who:20}{f'{a[0]} of {a[1]}':>26}{f'{b[0]} of {b[1]}':>20}" + (f'   ({b[2]} of these {b[0]} about an input of zero or infinity)' if b[2] else ''))
