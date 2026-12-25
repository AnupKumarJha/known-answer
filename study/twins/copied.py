"""Added after the scores were known: how often does a test file repeat the wrong number that stands in the code?

    python3 -I study/twins/copied.py        writes copied.csv

A number counts as wrong here if it stands in the function under test and not in the correct function. Some of the models' own mistakes have no such
number (a factor was left out, say); they are listed as "none" and stay out of the shares. A round number such as 1 or 0.5 can turn up in a test file by
chance, so numbers with three or more digits, not counting zeros at either end, are also counted on their own.
"""
import csv
import glob
import os
import re
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
NUMBER = re.compile(r'(?<![\w.])(?:\d[\d_]*\.?\d*|\.\d+)(?:[eE][-+]?\d+)?')


def code_only(text):
    """The function without its comments: the sentence above it contains numbers of its own, such as years and pages."""
    return re.sub(r'//[^\n]*', ' ', re.sub(r'/\*.*?\*/', ' ', text, flags=re.S))


def numbers(text):
    return {float(m.group(0).replace('_', '')) for m in NUMBER.finditer(text)}


def digits(value):
    return len(repr(value).split('e')[0].replace('.', '').strip('0'))


def one(pattern):
    found = glob.glob(os.path.join(HERE, pattern))
    assert len(found) == 1, (pattern, found)
    with open(found[0], encoding='utf-8') as f:
        return f.read()


rows, table = [], Counter()
for r in csv.DictReader(open(os.path.join(HERE, 'results.csv'), encoding='utf-8')):
    if r['part'] == 'other':
        continue
    name = f"{r['formula']}-{r['attempt']}"
    wrong = numbers(code_only(one(f"pairs/{r['part']}/{r['author']}/{name}*")))
    right = numbers(code_only(one(f"../shared-author/right/{r['formula']}*")))
    only = sorted(wrong - right)
    tests = numbers(one(f"replies/{r['part']}/{r['author']}/{name}.{r['repeat']}.reply.txt"))
    copied = 'none' if not only else 'yes' if set(only) & tests else 'no'
    telling = [x for x in only if digits(x) >= 3]
    copied_telling = 'none' if not telling else 'yes' if set(telling) & tests else 'no'
    missing = sorted(right - wrong)
    knows = 'none' if not missing else 'yes' if set(missing) & tests else 'no'
    rows.append([r['part'], r['formula'], r['author'], r['attempt'], r['repeat'], r['more_than_1_percent_off'], r['noticed'], ' '.join(map(str, only)), copied, copied_telling, knows])
    table[(r['part'], r['more_than_1_percent_off'], copied, copied_telling, r['noticed'])] += 1
with open(os.path.join(HERE, 'copied.csv'), 'w', newline='', encoding='utf-8') as f:
    out = csv.writer(f, lineterminator='\n')
    out.writerow(['part', 'formula', 'author', 'attempt', 'repeat', 'more_than_1_percent_off', 'noticed', 'numbers_only_in_the_wrong_function', 'test_file_repeats_one', 'repeats_one_with_three_or_more_digits', 'test_file_has_a_number_only_the_correct_function_has'])
    out.writerows(rows)
for k in sorted(table):
    print(dict(zip(('part', 'more than 1% off', 'repeats a wrong number', 'repeats one with 3 or more digits', 'noticed'), k)), table[k])
