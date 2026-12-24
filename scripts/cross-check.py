"""The Python half of cross-check.mjs: the switch against edited text, and the number slips against TypeScript's."""
import json
import math
import os
import random
import re
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'python'))
import known_answer as ka  # noqa: E402

table = json.load(sys.stdin)
wrong = 0
for text, theirs in table:
    ours = [[kind, float(to), now] for kind, to, now in ka.number_mistakes(text)]
    if ours != [[kind, float(to), now] for kind, to, now in theirs]:
        wrong += 1
        if wrong < 4:
            print('DIFFERS', text, ours, theirs)
print('Python and TypeScript make the same slips in %s of %s random numbers.' % (
    format(len(table) - wrong, ','), format(len(table), ',')))

r = random.Random(20261224)
numbers = [t for t, _ in table if t != '7.']


def total(depth):
    if depth == 0 or r.randrange(6) == 0:
        return r.choice([r.choice(numbers), r.choice(numbers), r.choice('xyz')])

    def part():
        return total(depth - 1)

    form = r.randrange(9)
    if form == 0:
        return '(%s %s %s) %s %s' % (part(), r.choice('+-'), part(), r.choice(['*', '/', '%', '//']), part())
    if form == 1:
        return '%s - (%s %s %s)' % (r.choice(numbers), part(), r.choice('+-'), part())
    if form == 2:
        return '(-(%s))' % part()
    if form == 3:
        return '%s(%s, %s)' % (r.choice(['min', 'max']), part(), part())
    if form == 4:
        return '%s(%s)' % (r.choice(['abs', 'math.floor', 'math.ceil', 'round', 'math.log', 'math.sin', 'math.atan', 'cos']), part())
    if form == 5:
        return '(%s if %s %s %s else %s)' % (part(), part(), r.choice(['<', '<=', '>', '>=', '==', '!=']), part(), part())
    if form == 6:
        return '(1 if (((%s) < (%s)) %s ((%s) >= (%s))) else 2)' % (part(), part(), r.choice(['and', 'or']), part(), part())
    if form == 7:
        return '((%s) ** (%s))' % (r.choice(['x', 'y', '2']), r.choice(['0.5', '2', '1.5']))
    return '(%s) %s (%s)' % (part(), r.choice('+-*/'), part())


def closing(text, at):
    depth = 0
    for i in range(at, len(text)):
        depth += {'(': 1, ')': -1}.get(text[i], 0)
        if text[i] == ')' and depth == 0:
            return i + 1
    raise AssertionError('no closing bracket')


def edited(source, m):
    start = sum(len(line) + 1 for line in source.split('\n')[:m['line'] - 1]) + m['column'] - 1
    end = start + len(m['was'])
    kind = m['kind']
    if kind == 'cases-swapped':
        return None
    if kind == 'sign-lost':
        return source[:start] + ' ' + source[end:]
    if kind == 'brackets':
        return source[:start] + ' ' + m['was'][1:-1] + ' ' + source[end:]
    if kind == 'abs-lost':
        return source[:start] + source[end:]
    if kind == 'angle-unit':
        factor = '* (math.pi / 180)' if m['to'] == 'to-radians' else '/ (math.pi / 180)'
        close = closing(source, end)
        if m['was'] in ka.ANGLE_IN:
            return '%s((%s) %s)%s' % (source[:end], source[end + 1:close - 1], factor, source[close:])
        return '%s(math.%s %s)%s' % (source[:start - 5], source[start:close], factor, source[close:])
    if source[start - 5:start] == 'math.' and m['now'] == 'round':  # round is not in math
        return source[:start - 5] + 'round' + source[end:]
    if m['was'] == 'round':
        return source[:start] + 'math.' + m['now'] + source[end:]
    return source[:start] + m['now'] + source[end:]


def answer(code, switch, given):
    try:
        names = {ka.SWITCH: switch}
        exec(code, names)
        return names['f'](*given)
    except (ArithmeticError, ValueError, TypeError) as e:
        return type(e).__name__


programs, mistakes, same, left_out = int(sys.argv[1]), 0, 0, 0
for _ in range(programs):
    source = ('import math\nfrom math import cos\ndef f(x, y, z):\n    k = %s\n    return %s + k\n' % (total(2), total(3)))
    tree, sites = ka.instrument(source, 'f.py')
    code = compile(tree, 'f.py', 'exec')
    for m in [None, *ka.plan_mistakes(sites)]:
        text = edited(source, m) if m else source
        if text is None:
            left_out += 1
            continue
        plain = compile(text, 'plain.py', 'exec')
        mistakes += 1
        ok = True
        for given in ((0.5, 12.25, -3), (7, 0, 1e3), (-2.5, 4, 0.01)):
            switch = ka.Switch(len(sites), m['site'], m['to']) if m else ka.Switch(len(sites))
            a, b = answer(code, switch, given), answer(plain, None, given)
            if repr(a) != repr(b):
                ok = False
        same += ok
        if not ok and mistakes - same < 5:
            print('DIFFERS', m and m['key'], '\n', source, text)
print('Python: %s random programs, %s edits of the text. The switch gave the same answers bit for bit for %s of %s. '
      '%s swapped cases have no one-place edit and were left out.' % tuple(
          format(x, ',') for x in (programs, mistakes, same, mistakes, left_out)))
sys.exit(1 if wrong or same != mistakes else 0)
