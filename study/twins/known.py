"""Added after the scores were known: does it matter whether the model can recall the formula at all?

    python3 -I study/twins/known.py

"Can recall" means here: in study/shared-author the same model wrote the same formula correctly in at least one of its other tries.
"""
import csv
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
classes = json.load(open(os.path.join(HERE, '../shared-author/classes.json'), encoding='utf-8'))
recalled = {(c['formula'], c['model']) for c in classes if c['class'] == 'right'}
rows = [r for r in csv.DictReader(open(os.path.join(HERE, 'results.csv'), encoding='utf-8')) if r['part'] != 'other']
paired = {(r['formula'], r['author'], r['attempt']) for r in rows if r['part'] == 'twin'}

for big in ('yes', 'no'):
    print(f'\nown mistake more than 1% off: {big}')
    for can in (True, False):
        here = [
            r
            for r in rows
            if r['more_than_1_percent_off'] == big
            and (r['formula'], r['author'], r['attempt']) in paired
            and ((r['formula'], r['author']) in recalled) == can
        ]
        keys = {(r['formula'], r['author'], r['attempt']) for r in here}
        words = 'recalled correctly in another try' if can else 'never recalled correctly'
        counts = ', '.join(
            f"{part}: {sum(r['noticed'] == 'yes' for r in here if r['part'] == part)} of {sum(r['part'] == part for r in here)} noticed" for part in ('own', 'twin')
        )
        print(f'  {words}: {len(keys)} pairs from {len({k[0] for k in keys})} formulas; {counts}')
