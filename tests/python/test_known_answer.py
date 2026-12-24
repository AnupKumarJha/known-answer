"""Runs under any Python from 3.9: python3 tests/python/test_known_answer.py"""
import ast
import json
import math
import os
import subprocess
import sys
import tempfile
import time
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, '..', '..', 'python', 'known_answer.py')
sys.path.insert(0, os.path.dirname(SCRIPT))
import known_answer as ka  # noqa: E402


def check(name, function, expected, args=(), **more):
    return {'id': name, 'claim': name, 'source': {'title': 'T', 'where': 'p. 1', 'url': 'https://example.org/'},
            'expected': expected, 'run': {'python': function, 'args': list(args)}, **more}


def plant(checks, targets, patience=0.4, most=2000):
    return ka.plant(checks, targets, HERE, most, ka.SEED, patience)


def run_text(source, call, site=-1, to=None):
    tree, sites = ka.instrument(source, 'x.py')
    names = {ka.SWITCH: ka.Switch(len(sites), site, to)}
    exec(compile(tree, 'x.py', 'exec'), names)
    return eval(call, names), sites


class Rewriting(unittest.TestCase):
    def test_every_syntax_survives(self):
        path = os.path.join(HERE, 'zoo.py')
        source = ka.read_source(path)
        answers = []
        for tree in (ast.parse(source), ka.instrument(source, 'zoo.py')[0]):
            names = {'__name__': 'zoo', '__file__': path, ka.SWITCH: ka.Switch(5000)}
            sys.modules['zoo'] = type(sys)('zoo')  # dataclasses looks its module up
            exec(compile(tree, path, 'exec'), names)
            answers.append(repr(names['everything']()))
        self.assertEqual(*answers)

    @unittest.skipIf(sys.version_info < (3, 10), 'match came with Python 3.10')
    def test_patterns_are_left_alone(self):
        source = ('def f(v):\n    match v:\n        case 1 | 2: return 3 * 4\n        case [x, -5.5]: return x + 1\n'
                  '        case {"a": 7}: return 8\n        case str(): return 9\n        case y if y > 10: return y - 1\n')
        for value, wanted in ((1, 12), ([4, -5.5], 5), ({'a': 7}, 8), ('t', 9), (20, 19)):
            self.assertEqual(run_text(source, 'f(%r)' % (value,))[0], wanted)

    def test_places_are_where_the_source_says(self):
        for line in ('é = "ü"; x = 2.5 * 1.25 - (3 - 7.5)', 'x = (1 +  # )\n  2.5) * 3 ** 2.5', 'x = 5 if 2 < 3 and 3.5 > 2 else 6'):
            _, sites = ka.instrument(line, 'x.py')
            self.assertTrue(sites)
            for s in sites:
                self.assertTrue(line.split('\n')[s['line'] - 1][s['column'] - 1:].startswith(s['text'].split('\n')[0]))

    def test_brackets(self):
        kinds = lambda text: [m['now'] for m in ka.plan_mistakes(ka.instrument('x = ' + text, 'x')[1]) if m['kind'] == 'brackets']
        self.assertEqual(kinds('(a + b) * c'), ['a + b'])
        self.assertEqual(kinds('a - (b - c)'), ['b - c'])
        self.assertEqual(kinds('return_(a + b) * c'), [])
        self.assertEqual(kinds('((a + b)) * c'), [])
        self.assertEqual(kinds('(a * b) + c'), [])
        self.assertEqual(kinds('((a + b) * c)'), ['a + b'])

    def test_a_chain_of_and_is_two_places(self):
        source = 'def f(a, b, c): return a and b and c'
        _, sites = ka.instrument(source, 'x')
        self.assertEqual([m['kind'] for m in ka.plan_mistakes(sites)], ['and-or'] * 2 + ['arguments-swapped'] * 0)
        self.assertEqual(run_text(source, 'f(0, 1, 5)', 0, 'or')[0], 5)
        self.assertEqual(run_text(source, 'f(0, 1, 5)', 1, 'or')[0], 5)
        self.assertEqual(run_text(source, 'f(0, 1, 0)', 1, 'or')[0], 0)

    def test_numbers_hidden_from_view(self):
        for text in ('0x10', '0b1', '3j', 'True', '"3.5"', "f'{3.5}'"):
            self.assertEqual(ka.plan_mistakes(ka.instrument('x = ' + text, 'x')[1]), [], text)


class Loading(unittest.TestCase):
    def test_nothing_is_left_over_between_mistakes(self):
        found = plant([check('area', 'package/outer.py:area', 40, [4])], ['package/outer.py', 'package/inner/scale.py'])
        by_file = {r['mistake']['file'] for r in found['rows']}
        self.assertEqual(by_file, {'package/outer.py', 'package/inner/scale.py'})
        factor = [r for r in found['rows'] if r['mistake']['file'].endswith('scale.py')]
        self.assertTrue(all(r['outcome'] == 'noticed' and r['how'] == 'differs' for r in factor))

    def test_a_file_named_like_a_module_of_python(self):
        with tempfile.TemporaryDirectory() as folder:
            with open(os.path.join(folder, 'random.py'), 'w') as f:
                f.write('def f(x):\n    return x * 2.5\n')
            found = ka.plant([check('a', 'random.py:f', 5, [2])], ['random.py'], folder, 2000, 1)
            self.assertGreater(sum(r['outcome'] == 'noticed' for r in found['rows']), 5)


class Survival(unittest.TestCase):
    def test_a_loop_that_never_ends(self):
        found = plant([check('a', 'trouble.py:steps', 15, [5])], ['trouble.py'])
        hung = [r['mistake']['was'] for r in found['rows'] if r.get('how') == 'hung']
        self.assertIn('+=', hung)

    def test_the_loop_counter_stops_it_before_the_clock(self):
        begun = time.perf_counter()
        found = plant([check('a', 'trouble.py:steps', 15, [5])], ['trouble.py'], patience=60)
        self.assertLess(time.perf_counter() - begun, 30)
        # Only the counter can say which check it was: when the clock runs out, the whole process has to go.
        self.assertIn(['a'], [r['noticedBy'] for r in found['rows'] if r.get('how') == 'hung'])

    def test_unbroken_code_that_never_ends(self):
        with tempfile.TemporaryDirectory() as folder:
            with open(os.path.join(folder, 'e.py'), 'w') as f:
                f.write('def f():\n    while True:\n        try:\n            while True:\n                pass\n'
                        '        except Exception:\n            pass\n')
            endless = check('a', 'e.py:f', 5)
            endless['run']['seconds'] = 0.3
            result = ka.run_check(endless, ka.Program(folder).load([endless], None)[0], limited=True)
            self.assertEqual(result['verdict'], 'error')
            self.assertRegex(result['error'], 'still running after 0.3 seconds.*"seconds"')
            with self.assertRaisesRegex(ka.Unusable, '1 check already fails'):
                ka.plant([endless], ['e.py'], folder, 2000, 1)

    def test_a_mistake_that_hangs_or_ends_python(self):
        checks = [check('sleep', 'trouble.py:asleep_at_500', 5), check('gone', 'trouble.py:gone_at_500', 5)]
        found = plant(checks, ['trouble.py'])
        how = {r.get('how') for r in found['rows']}
        self.assertLessEqual({'hung', 'crashed', 'differs'}, how)
        self.assertEqual(len(found['rows']), found['planned'])
        self.assertEqual([r['mistake']['key'] for r in found['rows']][:3],
                         [r['mistake']['key'] for r in plant(checks, ['trouble.py'])['rows']][:3])

    def test_endless_recursion_and_sys_exit(self):
        found = plant([check('a', 'trouble.py:deep', 6, [6]), check('b', 'trouble.py:leaves', 5, [5])], ['trouble.py'])
        self.assertIn('crashed', {r.get('how') for r in found['rows']})

    def test_refuses_a_failing_or_unsteady_list(self):
        with self.assertRaisesRegex(ka.Unusable, '1 check already fails'):
            plant([check('a', 'formulas.py:wind_chill', 99, [0, 15])], ['formulas.py'])
        with tempfile.TemporaryDirectory() as folder:
            with open(os.path.join(folder, 'r.py'), 'w') as f:
                f.write('import random\ndef f():\n    return random.random() * 0.5\n')
            unsteady = check('a', 'r.py:f', 0.5, tolerance=1, toleranceReason='any')
            with self.assertRaisesRegex(ka.Unusable, 'different answer each time'):
                ka.plant([unsteady], ['r.py'], folder, 2000, 1)


class Answers(unittest.TestCase):
    def test_an_expected_value_that_is_not_the_printed_one(self):
        for printed, expected in (('-19', -19), ('\u221219', -19), ('1,059.254', 1059.254), ('0.8500', 0.85), ('.5', 0.5),
                                  ('6.674 30(15) x 10^-11', 6.6743e-11), ('about 5', 7)):
            self.assertIsNone(ka.mistyped({'printed': printed, 'expected': expected}), printed)
        for printed, expected in (('0.0957', 0.0975), ('-19', 19), ('9.109e-31', 9.19e-31), ('5', 0)):
            self.assertRegex(ka.mistyped({'printed': printed, 'expected': expected}), 'not the same number')
            self.assertIsNone(ka.mistyped({'printed': printed, 'expected': expected, 'conversion': 'a unit'}))
        self.assertRegex(ka.mistyped({'expected': '-19'}), 'without quotes')
        self.assertIsNone(ka.mistyped({'expected': 'refuses'}))

    def test_a_stated_difference_covers_one_answer(self):
        stated = check('a', 'x.py:f', 4, knownDifference='rounding', codeGives=3)
        self.assertEqual([ka.run_check(stated, lambda v=v: v)['verdict'] for v in (3, 4, 9999)], ['differs', 'match', 'fail'])

    def test_values(self):
        import decimal
        import fractions
        self.assertEqual(ka.as_value(decimal.Decimal('1.5')), 1.5)
        self.assertEqual(ka.as_value(fractions.Fraction(1, 4)), 0.25)
        for bad in (None, [1], {'a': 1}, 1j):
            with self.assertRaises(ValueError):
                ka.as_value(bad)
        self.assertEqual(ka.pick([{'speed': 3}], '0.speed'), 3)
        self.assertEqual(ka.pick({'a': {1: 5}}, 'a.1'), 5)
        with self.assertRaisesRegex(ValueError, 'no "speed" to pick'):
            ka.pick([1], '0.speed')

    def test_refusing(self):
        for says, verdict in ((lambda: None, 'match'), (lambda: math.nan, 'match'), (lambda: 1 / 0, 'match'),
                              (lambda: math.inf, 'fail'), (lambda: 0, 'fail'), (lambda: '', 'fail')):
            self.assertEqual(ka.run_check(check('a', 'x.py:f', 'refuses'), says)['verdict'], verdict)

    def test_a_wrong_pick_is_not_a_refusal(self):
        wrong = check('a', 'x.py:f', 'refuses')
        wrong['run']['pick'] = 'sped'
        self.assertEqual(ka.run_check(wrong, lambda: {'speed': None})['verdict'], 'error')
        self.assertEqual(ka.run_check(wrong, lambda: None)['verdict'], 'match')

    def test_true_is_not_one(self):
        self.assertEqual(ka.run_check(check('a', 'x.py:f', 1), lambda: True)['verdict'], 'fail')
        self.assertEqual(ka.run_check(check('a', 'x.py:f', True), lambda: True)['verdict'], 'match')
        self.assertEqual(ka.run_check(check('a', 'x.py:f', 5.0), lambda: math.nan)['verdict'], 'fail')


class CommandLine(unittest.TestCase):
    def call(self, text, *args):
        with tempfile.TemporaryDirectory() as folder:
            path = os.path.join(folder, 'liste é.json')
            with open(path, 'wb') as f:
                f.write(text)
            return subprocess.run([sys.executable, SCRIPT, *args[:1], path, '--folder', HERE, *args[1:]],
                                  stdout=subprocess.PIPE, stderr=subprocess.PIPE, env={**os.environ, 'PYTHONIOENCODING': 'utf-8'})

    def list(self, *checks, **more):
        return json.dumps({'knownAnswers': 1, 'groups': [{'id': 'g', 'title': 'G', 'checks': list(checks)}], **more}).encode()

    def test_run_and_report(self):
        good = check('a', 'trouble.py:steps', 15, [5])
        ran = self.call(b'\xef\xbb\xbf' + self.list(good).replace(b', ', b',\r\n'), 'run')
        self.assertEqual((ran.returncode, b'1 of 1' in ran.stdout, b'must not end up' in ran.stdout), (0, True, False))
        self.assertEqual(self.call(self.list({**good, 'expected': 16}), 'run').returncode, 1)
        report = json.loads(self.call(self.list(good, code=['trouble.py']), 'plant', '--json', '--max', '12').stdout)
        self.assertEqual((report['format'], report['mistakes']['planted']), ('known-answer/plant', 12))

    def test_messages(self):
        for text, said in ((b'{', b'not valid JSON'), (b'[]', b'should start with'), (self.list(), b'no Python checks'),
                           (self.list(check('a', 'gone.py:f', 1)), b'There is no file gone.py'),
                           (self.list({'id': 'a'}), b'"claim" is missing')):
            ran = self.call(text, 'run')
            self.assertEqual(ran.returncode, 2)
            self.assertIn(said, ran.stderr)


if __name__ == '__main__':
    unittest.main()
