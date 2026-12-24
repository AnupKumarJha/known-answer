#!/usr/bin/env python3
"""Known Answer for Python: checks code against published values, and plants mistakes to see whether the checks notice.

    python3 known_answer.py run   known-answers.json
    python3 known_answer.py plant known-answers.json --json --max 2000 --seed 20261224

One file, standard library only, Python 3.9 or later. The list is the same known-answers.json that the `known-answer`
command reads, with checks such as {"python": "wind.py:wind_chill", "args": [0, 15]}. Validation of the list, the
linter, `next` and the written paragraph live in that command, which calls this file for the Python part.

How it plants mistakes: every place where one could be made is rewritten once to go through a switch (`__ka__`), and
then a fresh copy of the code is loaded for each mistake. The kinds of mistake and their order are those of
src/core/mistakes.ts, so that both languages plant the same mistakes in the same formula.

Copyright 2026 Anup Kumar Jha. Apache License 2.0.
"""
import _thread
import argparse
import ast
import builtins
import copy
import importlib
import importlib.abc
import importlib.machinery
import importlib.util
import io
import json
import keyword
import math
import operator
import os
import queue
import random
import re
import subprocess
import sys
import threading
import time
import tokenize

VERSION = '0.1.0'
SEED = 20261224
MAX_MISTAKES = 2000
SECONDS = 60  # longest wait for one check on the unbroken code, unless it says "seconds"
PATIENCE = 10.0  # seconds, on top of twenty times what the whole unbroken list takes
LOOP_LIMIT = 100_000
SWITCH = '__ka__'


class Unusable(Exception):
    """The input could not be used. The message is for the person at the keyboard."""


# --- the kinds of mistake ------------------------------------------------------------------------------------------

UNIT_SLIPS = {
    3.6: (1, 1 / 3.6), 60: (1, 3600), 3600: (1, 60), 24: (1,), 1440: (1, 60), 86400: (1, 3600), 273.15: (0,),
    10: (1, 100), 100: (1, 1000), 1000: (1, 100), 0.1: (1,), 0.01: (1,), 0.001: (1,),
}
ARITHMETIC = {'+': '-', '-': '+', '*': '/', '/': '*', '%': '*', '**': '*', '//': '/'}
BOUNDARY = {'<': '<=', '<=': '<', '>': '>=', '>=': '>'}
DIRECTION = {'<': '>', '<=': '>=', '>': '<', '>=': '<=', '==': '!=', '!=': '=='}
FUNCTION_SLIPS = {
    'min': [('min-max', 'max')], 'max': [('min-max', 'min')],
    'minimum': [('min-max', 'maximum')], 'maximum': [('min-max', 'minimum')],
    'log': [('log-base', 'log10')], 'log10': [('log-base', 'log')], 'log2': [('log-base', 'log')],
    'floor': [('rounding', 'ceil'), ('rounding', 'round')], 'ceil': [('rounding', 'floor'), ('rounding', 'round')],
    'round': [('rounding', 'floor'), ('rounding', 'ceil')], 'trunc': [('rounding', 'round')],
    'abs': [('abs-lost', 'identity')], 'fabs': [('abs-lost', 'identity')], 'absolute': [('abs-lost', 'identity')],
}
ANGLE_IN = {'sin', 'cos', 'tan'}
ANGLE_OUT = {'asin', 'acos', 'atan', 'atan2', 'arcsin', 'arccos', 'arctan', 'arctan2'}
RADIANS_PER_DEGREE = math.pi / 180


def typed(mantissa):
    """A number as a person would type it: no leading zeros, a 0 before a bare point, no trailing point."""
    out = re.sub(r'^0+(?=\d)', '', mantissa)
    return re.sub(r'\.$', '', re.sub(r'^\.', '0.', out))


def move_point(mantissa, by):
    point = mantissa.find('.')
    digits = mantissa.replace('.', '')
    at = (len(digits) if point < 0 else point) + by
    if at > len(digits):
        return digits + '0'
    whole = '0' if at <= 0 else digits[:at]
    rest = '0' * -at + digits if at <= 0 else digits[at:]
    return whole if point < 0 and re.fullmatch('0*', rest) else whole + '.' + rest


def number_mistakes(text):
    """[(kind, value, text)] for a decimal number, given its text. Two slips with the same value count once."""
    if not re.fullmatch(r'([0-9][0-9_]*\.?[0-9_]*|\.[0-9][0-9_]*)([eE][+-]?[0-9][0-9_]*)?', text):
        return []
    parts = re.split('[eE]', text.replace('_', ''))
    mantissa, power = parts[0], int(parts[1]) if len(parts) > 1 else None
    tail = '' if power is None else 'e%d' % power
    original = float(mantissa + tail)
    whole = mantissa.isdigit() and power is None
    out = []

    def add(kind, digits, end=tail):
        now = typed(digits) + end
        value = float(now)
        if math.isfinite(value) and value != original and all(value != o[1] for o in out):
            # As Python would read it: 1.5 with its last digit lost is the whole number 1, not 1.0.
            out.append((kind, int(now) if now.isdigit() else value, now))

    places = [i for i, c in enumerate(mantissa) if c != '.']
    for i, j in zip(places, places[1:]):
        c = list(mantissa)
        c[i], c[j] = c[j], c[i]
        add('digit-swap', ''.join(c))
    if len(places) > 1:
        for i in places:
            add('digit-drop', mantissa[:i] + mantissa[i + 1:])
    for i in places:
        add('digit-double', mantissa[:i + 1] + mantissa[i:])
    if power:
        add('exponent-sign', mantissa, 'e%d' % -power)
    if whole and original <= 1000:
        add('off-by-one', str(int(original) + 1))
        if original > 0:
            add('off-by-one', str(int(original) - 1))
    for factor in UNIT_SLIPS.get(original, ()):
        add('unit-factor', repr(factor), '')
    if power is not None:
        add('decimal-slip', mantissa, 'e%d' % (power + 1))
        add('decimal-slip', mantissa, 'e%d' % (power - 1))
    elif not whole or original >= 10:
        add('decimal-slip', move_point(mantissa, 1))
        add('decimal-slip', move_point(mantissa, -1))
    return out


def slips_at(place, text):
    if place == 'number':
        return number_mistakes(text)
    if place == 'arithmetic':
        assigns = text.endswith('=')
        to = ARITHMETIC[text[:-1] if assigns else text]
        return [('arithmetic', to, to + '=' if assigns else to)]
    if place == 'compare':
        slips = [('boundary', BOUNDARY[text], BOUNDARY[text])] if text in BOUNDARY else []
        return slips + [('direction', DIRECTION[text], DIRECTION[text])]
    if place == 'minus':
        return [('sign-lost', 'lost', 'no minus')]
    if place == 'logic':
        other = 'or' if text == 'and' else 'and'
        return [('and-or', other, other)]
    if place == 'cases':
        return [('cases-swapped', 'swapped', 'the two cases swapped')]
    if place == 'brackets':
        return [('brackets', 'removed', re.sub(r'\s+', ' ', text[1:-1]).strip())]
    if place == 'math':
        return [(kind, to, 'nothing' if to == 'identity' else to) for kind, to in FUNCTION_SLIPS[text]]
    if place in ('angle-in', 'angle-out'):
        return [('angle-unit', 'to-radians', text + ', angle × π/180'),
                ('angle-unit', 'to-degrees', text + ', angle × 180/π')]
    if place == 'index':
        return [('off-by-one', 1, text + ' + 1'), ('off-by-one', -1, text + ' - 1')]
    return [('arguments-swapped', 'swapped', 'the first two arguments swapped')]


def plan_mistakes(sites):
    """Every single mistake for a set of places, in the order of the source."""
    return [
        {'key': '%s:%d:%d:%s:%s' % (s['file'], s['line'], s['column'], kind, now), 'site': s['id'], 'kind': kind,
         'to': to, 'was': s['text'], 'now': now, 'file': s['file'], 'line': s['line'], 'column': s['column']}
        for s in sites for kind, to, now in slips_at(s['place'], s['text'])
    ]


# --- the switch ----------------------------------------------------------------------------------------------------

class LoopLimit(BaseException):
    """Thrown by the guard in every loop. Not an Exception, so that `except Exception` in the code cannot hide it."""


APPLY = {
    '+': operator.add, '-': operator.sub, '*': operator.mul, '/': operator.truediv, '%': operator.mod,
    '**': operator.pow, '//': operator.floordiv, '<': operator.lt, '<=': operator.le, '>': operator.gt,
    '>=': operator.ge, '==': operator.eq, '!=': operator.ne,
}
IN_PLACE = {
    '+': operator.iadd, '-': operator.isub, '*': operator.imul, '/': operator.itruediv, '%': operator.imod,
    '**': operator.ipow, '//': operator.ifloordiv,
}
NOT_NUMBERS = (str, bytes, list, tuple, dict, set)


def _scaled(f):
    """floor or ceil that takes the number of decimals, as Python's round does."""
    return lambda x, digits=None: f(x) if digits is None else f(x * 10 ** digits) / 10 ** digits


class Switch:
    """What rewritten code talks to. It answers as the source says everywhere except at one place."""

    def __init__(self, places, site=-1, to=None):
        self.site, self.to = site, to
        self.seen, self.text = bytearray(places), bytearray(places)
        self.ticks, self.limit = 0, math.inf

    def _at(self, i):
        self.seen[i] = 1
        return i == self.site

    def s(self, i):
        return self._at(i)

    def n(self, i, value):
        return self.to if self._at(i) else value

    def b(self, i, op, left, right):
        if self._at(i):
            op = self.to
        if isinstance(left, NOT_NUMBERS) or isinstance(right, NOT_NUMBERS):
            self.text[i] = 1
        return APPLY[op](left, right)

    def a(self, i, op, left, right):
        """`x += y`, which changes a list or an array where it stands instead of making a new one."""
        if self._at(i):
            op = self.to
        if isinstance(left, NOT_NUMBERS) or isinstance(right, NOT_NUMBERS):
            self.text[i] = 1
        return IN_PLACE[op](left, right)

    def u(self, i, value):
        return value if self._at(i) else -value

    def t(self, i, test):
        return not test if self._at(i) else test

    def m(self, i, function, home):
        if not self._at(i):
            return function
        if self.to == 'identity':
            return lambda x, *_: x
        if home == 'builtins' and self.to in ('floor', 'ceil'):
            return _scaled(getattr(math, self.to))
        for place in (sys.modules.get(home), math, builtins):
            if hasattr(place, self.to):
                return getattr(place, self.to)
        return function

    def k(self, i, angle):
        if not self._at(i):
            return angle
        return angle * RADIANS_PER_DEGREE if self.to == 'to-radians' else angle / RADIANS_PER_DEGREE

    def i(self, i, index):
        here = self._at(i)
        try:
            if isinstance(index, bool):
                raise TypeError
            operator.index(index)
        except TypeError:
            self.text[i] = 1
            return index
        return index + self.to if here else index

    def w(self, i, args):
        return [args[1], args[0], *args[2:]] if self._at(i) else args

    def g(self):
        self.ticks += 1
        if self.ticks > self.limit:
            raise LoopLimit('this loop ran far longer than it does in the unbroken code')


# --- rewriting the source ------------------------------------------------------------------------------------------

SIGNS = {ast.Add: '+', ast.Sub: '-', ast.Mult: '*', ast.Div: '/', ast.Mod: '%', ast.Pow: '**', ast.FloorDiv: '//'}
COMPARISONS = {ast.Lt: '<', ast.LtE: '<=', ast.Gt: '>', ast.GtE: '>=', ast.Eq: '==', ast.NotEq: '!='}
PRECEDENCE = {'**': 3, '*': 2, '/': 2, '%': 2, '//': 2, '+': 1, '-': 1}
MODULES = ('math', 'numpy')
BUILT_IN = ('min', 'max', 'abs', 'round')
# Swapping these two arguments never looks like a slip in a formula, and is always noticed.
NOT_SWAPPED = {'isinstance', 'issubclass', 'getattr', 'hasattr', 'setattr', 'delattr'}
IGNORED = {tokenize.NL, tokenize.NEWLINE, tokenize.COMMENT, tokenize.INDENT, tokenize.DEDENT}


def is_text(node):
    return isinstance(node, ast.JoinedStr) or (isinstance(node, ast.Constant) and isinstance(node.value, (str, bytes)))


class Rewriter(ast.NodeTransformer):
    def __init__(self, source, file, first):
        self.source, self.file, self.first, self.sites = source, file, first, []
        self.lines = source.splitlines(keepends=True)
        self.starts = [0]
        for line in self.lines:
            self.starts.append(self.starts[-1] + len(line))
        self.encoded = [None if line.isascii() else line.encode('utf-8') for line in self.lines]
        self.tokens = [
            (t.string, self.starts[t.start[0] - 1] + t.start[1], self.starts[t.end[0] - 1] + t.end[1])
            for t in tokenize.generate_tokens(io.StringIO(source).readline)
            if t.type not in IGNORED and t.start[0] <= len(self.lines)
        ]
        self.at_start = {start: i for i, (_, start, _) in enumerate(self.tokens)}
        self.at_end = {end: i for i, (_, _, end) in enumerate(self.tokens)}
        self.modules, self.functions = {}, {name: ('builtins', name) for name in BUILT_IN}
        self.sum = None

    def run(self):
        tree = ast.parse(self.source, self.file)
        for node in ast.walk(tree):
            if isinstance(node, ast.Name) and node.id == SWITCH:
                raise Unusable('%s already uses the name %s, which this tool needs for itself.' % (self.file, SWITCH))
            if isinstance(node, ast.Import):
                for a in node.names:
                    if a.name in MODULES:
                        self.modules[a.asname or a.name] = a.name
            elif isinstance(node, ast.ImportFrom) and node.module in MODULES:
                for a in node.names:
                    self.functions[a.asname or a.name] = (node.module, a.name)
        return ast.fix_missing_locations(self.visit(tree))

    # Positions. Python counts columns in bytes; people and tokens count characters.

    def offset(self, line, column):
        encoded = self.encoded[line - 1]
        if encoded is not None:
            column = len(encoded[:column].decode('utf-8'))
        return self.starts[line - 1] + column

    def start(self, node):
        return self.offset(node.lineno, node.col_offset)

    def end(self, node):
        return self.offset(node.end_lineno, node.end_col_offset)

    def raw(self, node):
        return self.source[self.start(node):self.end(node)]

    def token_between(self, left, right, wanted):
        """Offsets of a sign that stands between two nodes, past brackets, spaces and comments."""
        i = self.at_end[self.end(left)] + 1
        while self.tokens[i][1] < self.start(right):
            if self.tokens[i][0] == wanted:
                return self.tokens[i][1:]
            i += 1
        raise AssertionError('no %s in %s' % (wanted, self.file))

    def add(self, place, start, end):
        low, high = 0, len(self.starts) - 1
        while low < high:
            middle = (low + high + 1) // 2
            low, high = (middle, high) if self.starts[middle] <= start else (low, middle - 1)
        i = self.first + len(self.sites)
        self.sites.append({'id': i, 'file': self.file, 'line': low + 1, 'column': start - self.starts[low] + 1,
                           'place': place, 'text': self.source[start:end]})
        return i

    def ask(self, node, method, *args):
        """`__ka__.method(...)` in the place of a node."""
        switch = ast.Attribute(ast.Name(SWITCH, ast.Load()), method, ast.Load())
        return ast.copy_location(
            ast.Call(switch, [a if isinstance(a, ast.AST) else ast.Constant(a) for a in args], []), node)

    # A sum ends where anything other than an arithmetic sign begins, as in the TypeScript version.

    def visit(self, node):
        if isinstance(node, ast.BinOp) and type(node.op) in SIGNS:
            return self.arithmetic(node)
        outer, self.sum = self.sum, None
        out = super().visit(node)
        self.sum = outer
        return out

    def bracketed(self, node):
        """Offsets of the brackets right around a node, or None."""
        before, after = self.at_start.get(self.start(node)), self.at_end.get(self.end(node))
        if not before or after is None or after + 1 >= len(self.tokens):
            return None
        if self.tokens[before - 1][0] != '(' or self.tokens[after + 1][0] != ')':
            return None
        return self.tokens[before - 1][1], self.tokens[after + 1][2], before - 1, after + 1

    def operand(self, node):
        """One side of a sum. In brackets it is a sum of its own."""
        if self.bracketed(node):
            outer, self.sum = self.sum, None
            out = self.visit(node)
            self.sum = outer
            return out
        return self.visit(node)

    def arithmetic(self, node):
        outermost = self.sum is None
        if outermost:
            self.sum = (node, [])
        whole, found = self.sum
        if is_text(node.left) or is_text(node.right):
            node.left, node.right = self.operand(node.left), self.operand(node.right)
            out = node
        else:
            sign = SIGNS[type(node.op)]
            loose = self.loose_brackets(node, sign, whole)
            if loose:
                found.append(loose)
            i = self.add('arithmetic', *self.token_between(node.left, node.right, sign))
            left = self.operand(node.left)
            out = self.ask(node, 'b', i, sign, left, self.operand(node.right))
        if outermost:
            self.sum = None
            for i, without in found:
                out = ast.copy_location(ast.IfExp(self.ask(node, 's', i), without, out), node)
        return out

    def loose_brackets(self, node, sign, whole):
        """Brackets beside a sign whose loss would change the order of working, and the whole sum without them."""
        outer = PRECEDENCE[sign]

        def matters(side, when_equal):
            inner = PRECEDENCE[SIGNS[type(side.op)]] if isinstance(side, ast.BinOp) and type(side.op) in SIGNS else 9
            return outer > inner or (outer == inner and when_equal)

        if self.bracketed(node.left) and matters(node.left, sign == '**'):
            side = node.left
        elif self.bracketed(node.right) and matters(node.right, sign in ('-', '/', '//', '%')):
            side = node.right
        else:
            return None
        start, end, before, after = self.bracketed(side)
        doubled = (before > 0 and self.tokens[before - 1][0] == '(' and after + 1 < len(self.tokens)
                   and self.tokens[after + 1][0] == ')')
        # `((a + b)) * c` loses nothing with one pair; `((a + b) * c)` ends its outer pair elsewhere.
        if doubled:
            return None
        without = ' '.join([self.source[self.start(whole):start], self.source[start + 1:end - 1],
                            self.source[end:self.end(whole)]])
        try:
            tree = ast.parse('(' + without + '\n)', mode='eval').body
        except SyntaxError:
            return None
        for part in ast.walk(tree):  # errors in the shortened sum are reported at the line of the original
            if hasattr(part, 'lineno'):
                ast.copy_location(part, node)
        return self.add('brackets', start, end), tree

    # Everything else that can be mistaken.

    def visit_Constant(self, node):
        if isinstance(node.value, bool) or not isinstance(node.value, (int, float)):
            return node
        if not number_mistakes(self.raw(node)):
            return node
        return self.ask(node, 'n', self.add('number', self.start(node), self.end(node)), node)

    def visit_UnaryOp(self, node):
        if not isinstance(node.op, ast.USub):
            return self.generic_visit(node)
        i = self.add('minus', self.start(node), self.start(node) + 1)
        return self.ask(node, 'u', i, self.visit(node.operand))

    def visit_Compare(self, node):
        if (len(node.ops) != 1 or type(node.ops[0]) not in COMPARISONS or is_text(node.left)
                or is_text(node.comparators[0])):
            return self.generic_visit(node)
        sign, right = COMPARISONS[type(node.ops[0])], node.comparators[0]
        i = self.add('compare', *self.token_between(node.left, right, sign))
        left = self.visit(node.left)
        return self.ask(node, 'b', i, sign, left, self.visit(right))

    def visit_BoolOp(self, node):
        # `a and b and c` is two places, as it is two signs. The copies are plain code: only one mistake at a time.
        word, other = ('and', ast.Or) if isinstance(node.op, ast.And) else ('or', ast.And)
        plain, out = copy.deepcopy(node.values[0]), None
        for left, right in zip(node.values, node.values[1:]):
            i = self.add('logic', *self.token_between(left, right, word))
            out = out if out is not None else self.visit(left)
            alone = copy.deepcopy(right)
            swapped = ast.BoolOp(other(), [copy.deepcopy(plain), copy.deepcopy(alone)])
            plain = ast.copy_location(ast.BoolOp(node.op, [plain, alone]), node)
            out = ast.IfExp(self.ask(node, 's', i), swapped, ast.BoolOp(node.op, [out, self.visit(right)]))
            out = ast.copy_location(out, node)
        return out

    def visit_IfExp(self, node):
        i = self.add('cases', *self.token_between(node.body, node.test, 'if'))
        body = self.visit(node.body)
        test = self.ask(node.test, 't', i, self.visit(node.test))
        return ast.copy_location(ast.IfExp(test, body, self.visit(node.orelse)), node)

    def mathematical(self, function):
        """(module, name) of a function of math, numpy or Python itself, whatever it was imported as."""
        if isinstance(function, ast.Attribute) and isinstance(function.value, ast.Name):
            home = self.modules.get(function.value.id)
            return (home, function.attr) if home else None
        return self.functions.get(function.id) if isinstance(function, ast.Name) else None

    def visit_Call(self, node):
        args = node.args
        known = self.mathematical(node.func)
        if known and args and not isinstance(args[0], ast.Starred):
            home, name = known
            end = self.end(node.func)
            start = end - len(node.func.attr if isinstance(node.func, ast.Attribute) else node.func.id)
            # log(x, 10) already says its base.
            if name in FUNCTION_SLIPS and not (name.startswith('log') and len(args) > 1):
                i = self.add('math', start, end)
                self.sites[-1]['text'] = name
                node.func = self.ask(node.func, 'm', i, node.func, home)
                return self.arguments_only(node)
            if name in ANGLE_IN:
                i = self.add('angle-in', start, end)
                self.arguments_only(node)
                node.args[0] = self.ask(node, 'k', i, node.args[0])
                return node
            if name in ANGLE_OUT:
                i = self.add('angle-out', start, end)
                return self.ask(node, 'k', i, self.arguments_only(node))
        plain = (ast.Name, ast.Attribute)
        if (len(args) >= 2 and all(isinstance(a, plain) for a in args[:2]) and self.raw(args[0]) != self.raw(args[1])
                and not (isinstance(node.func, ast.Name) and node.func.id in NOT_SWAPPED)):
            i = self.add('arguments', self.start(args[0]), self.end(args[1]))
            node.func = self.visit(node.func)
            self.arguments_only(node)
            node.args = [ast.copy_location(
                ast.Starred(self.ask(node, 'w', i, ast.List(node.args, ast.Load())), ast.Load()), node)]
            return node
        return self.generic_visit(node)

    def arguments_only(self, node):
        node.args = [self.visit(a) for a in node.args]
        node.keywords = [self.visit(k) for k in node.keywords]
        return node

    def visit_Subscript(self, node):
        node.value = self.visit(node.value)
        inside = node.slice
        if isinstance(inside, (ast.Name, ast.Attribute, ast.Call)):
            i = self.add('index', self.start(inside), self.end(inside))
            node.slice = self.ask(inside, 'i', i, self.visit(inside))
        else:
            node.slice = self.visit(inside)
        return node

    def visit_loop(self, node):
        node = self.generic_visit(node)
        node.body.insert(0, ast.copy_location(ast.Expr(self.ask(node, 'g')), node))
        return node

    visit_For = visit_While = visit_AsyncFor = visit_loop

    def visit_AugAssign(self, node):
        if type(node.op) not in SIGNS or is_text(node.value) or not self.is_plain_target(node.target):
            node.target, node.value = self.visit(node.target), self.visit(node.value)
            return node
        sign = SIGNS[type(node.op)]
        i = self.add('arithmetic', *self.token_between(node.target, node.value, sign + '='))
        target = self.visit(node.target)
        read = copy.deepcopy(target)
        read.ctx = ast.Load()
        return ast.copy_location(ast.Assign([target], self.ask(node, 'a', i, sign, read, self.visit(node.value))), node)

    def is_plain_target(self, node):
        """`x`, `self.total`, `sums[i]`: a target that can be named twice without running anything twice."""
        if isinstance(node, ast.Name):
            return True
        if isinstance(node, ast.Attribute):
            return self.is_plain_target(node.value)
        return (isinstance(node, ast.Subscript) and self.is_plain_target(node.value)
                and (isinstance(node.slice, ast.Constant) or self.is_plain_target(node.slice)))

    # Left alone: types, decorators, patterns, and the text of f-strings.

    def keep(self, node):
        return node

    visit_JoinedStr = visit_TemplateStr = visit_TypeAlias = visit_pattern = keep
    visit_MatchValue = visit_MatchMapping = visit_MatchClass = visit_MatchSequence = visit_MatchOr = visit_MatchAs = keep

    def visit_arg(self, node):
        return node

    def visit_AnnAssign(self, node):
        node.value = self.visit(node.value) if node.value else None
        return node

    def visit_FunctionDef(self, node):
        node.args = self.visit(node.args)
        node.body = [self.visit(b) for b in node.body]
        return node

    visit_AsyncFunctionDef = visit_FunctionDef

    def visit_ClassDef(self, node):
        node.body = [self.visit(b) for b in node.body]
        return node


def instrument(source, file, first=0):
    """The rewritten program, compiled, and the places in it. `first` is the number of the first place."""
    rewriter = Rewriter(source, file, first)
    tree = rewriter.run()
    return tree, rewriter.sites


# --- loading the code afresh ---------------------------------------------------------------------------------------

def read_source(path):
    with open(path, 'rb') as f:
        data = f.read()
    encoding, _ = tokenize.detect_encoding(io.BytesIO(data).readline)
    return data.decode(encoding).replace('\r\n', '\n').replace('\r', '\n')


class Loader(importlib.machinery.SourceFileLoader):
    """Runs one local file from compiled code kept in memory, with the switch in its names."""

    def __init__(self, name, path, code, switch):
        super().__init__(name, path)
        self.code, self.switch = code, switch

    def get_code(self, fullname):
        return self.code

    def exec_module(self, module):
        module.__dict__[SWITCH] = self.switch
        super().exec_module(module)


class Program(importlib.abc.MetaPathFinder):
    """The local files of a list. Installed packages are imported as usual, once."""

    def __init__(self, folder, targets=()):
        self.folder = os.path.realpath(folder)
        self.code, self.sites, self.switch = {}, [], None
        self.roots = {self.folder}
        for name in sorted(targets, key=lambda n: os.path.realpath(os.path.join(self.folder, n))):
            path = os.path.realpath(os.path.join(self.folder, name))
            try:
                tree, sites = instrument(read_source(path), name.replace(os.sep, '/'), len(self.sites))
            except OSError:
                raise Unusable('There is no file %s. Names in "code" are relative to the list.' % name)
            except (SyntaxError, UnicodeDecodeError, tokenize.TokenError) as e:
                raise Unusable('%s could not be read by Python %d.%d: %s' % (name, *sys.version_info[:2], e))
            self.code[path] = compile(tree, path, 'exec')
            self.sites += sites
        sys.meta_path.insert(0, self)

    def is_local(self, path):
        parts = path.split(os.sep)
        return (path.endswith('.py') and any(path.startswith(r + os.sep) for r in self.roots)
                and 'site-packages' not in parts and 'dist-packages' not in parts and path != os.path.realpath(__file__))

    def find_spec(self, fullname, path=None, target=None):
        spec = importlib.machinery.PathFinder.find_spec(fullname, path)
        if spec is None or not spec.origin or not self.is_local(os.path.realpath(spec.origin)):
            return None
        return self.spec(fullname, spec.origin, spec.submodule_search_locations)

    def spec(self, name, path, search=None):
        real = os.path.realpath(path)
        if real not in self.code:
            self.code[real] = compile(read_source(path), path, 'exec', dont_inherit=True)
        loader = Loader(name, path, self.code[real], self.switch)
        return importlib.util.spec_from_file_location(name, path, loader=loader, submodule_search_locations=search)

    def forget(self):
        for name, module in list(sys.modules.items()):
            origin = getattr(getattr(module, '__spec__', None), 'origin', None)
            if isinstance(origin, str) and name != '__main__' and self.is_local(os.path.realpath(origin)):
                del sys.modules[name]

    def load(self, checks, switch):
        """Fresh copies of every file the checks call: [function or exception], in the order of the checks."""
        self.forget()
        self.switch = switch
        modules = {}
        for check in checks:
            file = check['run']['python'].rpartition(':')[0]
            if file not in modules:
                modules[file] = self.module(file)
        return [self.function(modules[c['run']['python'].rpartition(':')[0]], c['run']['python']) for c in checks]

    def module(self, file):
        path = os.path.realpath(os.path.join(self.folder, file))
        if not os.path.isfile(path):
            raise Unusable('There is no file %s. Names in the list are relative to the list.' % file)
        root, name = os.path.split(path[:-len('.py')])
        while os.path.isfile(os.path.join(root, '__init__.py')):  # a file in a package is imported as part of it
            root, package = os.path.split(root)
            name = package + '.' + name
        self.roots.add(root)
        if root not in sys.path:
            sys.path.insert(0, root)
        present = sys.modules.get(name)
        if present is not None:
            origin = getattr(getattr(present, '__spec__', None), 'origin', None)
            if isinstance(origin, str) and os.path.realpath(origin) == path:
                return present
            name = 'known_answer_' + name  # the file has the name of a module that Python itself uses
        elif '.' in name:
            return importlib.import_module(name)
        spec = self.spec(name, path)
        module = importlib.util.module_from_spec(spec)
        sys.modules[name] = module
        try:
            spec.loader.exec_module(module)
        except BaseException:
            del sys.modules[name]
            raise
        return module

    def function(self, module, call):
        found = module
        for part in call.rpartition(':')[2].split('.'):
            if not hasattr(found, part):
                return AttributeError('%s has no function named %s.' % tuple(call.rsplit(':', 1)))
            found = getattr(found, part)
        return found


# --- running checks ------------------------------------------------------------------------------------------------

class NothingToPick(ValueError):
    """`pick` names something the answer does not have. A mistake in the list, never a refusal by the code."""


def pick(answer, path):
    """pick(answer, '0.speed') is answer[0]['speed'], or answer[0].speed."""
    for step in path.split('.') if path else []:
        if answer is None:
            return None
        try:
            if isinstance(answer, dict):
                answer = answer[step] if step in answer else answer[int(step)]
            elif re.fullmatch('[0-9]+', step):
                answer = answer[int(step)]
            else:
                answer = getattr(answer, step)
        except (KeyError, IndexError, ValueError, TypeError, AttributeError):
            raise NothingToPick('The answer has no "%s" to pick (looking for "%s").' % (step, path)) from None
    return answer


def as_value(answer):
    """What the code returned, as a plain number, text or true/false."""
    if type(answer).__module__.partition('.')[0] == 'numpy' and getattr(answer, 'size', 0) == 1:
        answer = answer.item()  # a numpy number, or an array that holds one
    if isinstance(answer, (bool, int, float, str)):
        return answer
    if answer is None:
        raise ValueError('The code returned nothing.')
    if not isinstance(answer, complex) and hasattr(answer, '__float__') and not hasattr(answer, '__len__'):
        return float(answer)  # Decimal, Fraction
    raise ValueError('The code returned %s, not one value. Use "pick" to say which part, for example "pick": "0".'
                     % ('a list' if isinstance(answer, (list, tuple)) else 'a ' + type(answer).__name__))


def is_nan(x):
    return isinstance(x, float) and math.isnan(x)


def is_number(x):
    return isinstance(x, (int, float)) and not isinstance(x, bool)


def agrees(check, actual):
    expected = check['expected']
    if not is_number(expected) or not is_number(actual):
        return type(actual) is type(expected) and actual == expected
    return math.isfinite(actual) and abs(actual - expected) <= (check.get('tolerance') or 0) + 1e-12 * max(1, abs(expected))


PRINTED = re.compile(r'([+-]?)(\d*)(?:\.(\d*))?(?:\((\d+)\))?(?:e([+-]?\d+))?', re.I | re.ASCII)
QUOTED = re.compile(r'\s*[+\-\u2212]?(\d[\d,]*\.?\d*|\.\d+)(e[+-]?\d+)?\s*', re.I | re.ASCII)


def printed_value(text):
    """The number that a printed text stands for, or None. The same reading as src/core/width.ts."""
    text = re.sub('[\u2212\u2012\u2013]', '-', re.sub(r'[\s\ufeff]', '', text))
    text = re.sub(r'[\u00d7x*\u00b7]10\^?([+-]?\d+)$', r'e\1', text, flags=re.I)
    if re.match(r'[+-]?\d{1,3}(,\d{3})+(\.|\(|e|$)', text, re.I):
        text = text.replace(',', '')
    m = PRINTED.fullmatch(text) if len(text) <= 200 else None
    if not m or not (m[2] or m[3]):
        return None
    return float('%s%s.%se%s' % (m[1], m[2] or 0, m[3] or 0, m[5] or 0))


def mistyped(check):
    """Why a check cannot be compared: a number in quotes, or an expected value that is not the printed one."""
    expected, printed = check['expected'], check.get('printed')
    if isinstance(expected, str) and QUOTED.fullmatch(expected):
        return '"expected" is "%s" and must be a number without quotes.' % expected
    if not is_number(expected) or not isinstance(printed, str) or (check.get('conversion') or '').strip():
        return None
    value = printed_value(printed)
    if value is None or abs(value - expected) <= 1e-12 * abs(value):
        return None
    return ('"printed" is %s and "expected" is %s, which is not the same number. Read the source again and correct the wrong '
            'one. If the source uses another unit, say how it was converted in "conversion".' % (printed, expected))


def as_explained(check, actual):
    """Whether a check that differs from its source still differs in the way its reason explains."""
    if 'codeGives' not in check or (check['codeGives'] == 'refuses' and is_nan(actual)):
        return True
    return agrees({'expected': check['codeGives'], 'tolerance': check.get('tolerance')}, actual)


class StillRunning(ValueError):
    pass


class TimeLimit:
    """Stops what runs inside `with` after some seconds. Code written in C cannot be interrupted: then Python itself ends."""

    def __init__(self, seconds, what, advice=''):
        self.seconds, self.what, self.advice = seconds, what, advice
        self.over, self.rang = threading.Event(), False

    def message(self):
        return '%s was still running after %g seconds, so it was stopped.%s' % (self.what, self.seconds, self.advice)

    def watch(self):
        if self.over.wait(self.seconds):
            return
        self.rang = True
        for _ in range(20):  # the code may catch the first ones
            _thread.interrupt_main()
            if self.over.wait(0.5):
                return
        os.write(2, (self.message() + '\n').encode('utf-8'))
        os._exit(2)

    def __enter__(self):
        threading.Thread(target=self.watch, daemon=True).start()

    def __exit__(self, *_):
        self.over.set()
        if self.rang:
            try:
                time.sleep(0.05)  # an interrupt may still be on its way
            except KeyboardInterrupt:
                pass
            raise StillRunning(self.message()) from None


def answer_of(check, function):
    if isinstance(function, Exception):
        raise function
    run = check['run']
    # Copies, because the code may sort or fill the list it is given.
    given = copy.deepcopy(run.get('args') or []), copy.deepcopy(run.get('kwargs') or {})
    if check['expected'] != 'refuses':
        return as_value(pick(function(*given[0], **given[1]), run.get('pick')))
    try:
        answer = pick(function(*given[0], **given[1]), run.get('pick'))
    except NothingToPick:
        raise
    except Exception:
        return 'refuses'
    if answer is None or is_nan(answer):
        return 'refuses'
    answer = as_value(answer)
    return 'refuses' if is_nan(answer) else answer


def run_check(check, function, limited=False):
    """Runs one check. `limited` is for the unbroken code: with a mistake planted, the parent process keeps the time."""
    wrong = mistyped(check)
    if wrong:
        return {'id': check['id'], 'verdict': 'error', 'error': wrong, 'ms': 0}
    begun = time.perf_counter()
    result = {'id': check['id']}
    try:
        if limited:
            with TimeLimit(check['run'].get('seconds') or SECONDS, 'The code', ' Allow it more with "seconds".'):
                actual = answer_of(check, function)
        else:
            actual = answer_of(check, function)
        explained = check.get('knownDifference') and as_explained(check, actual)
        result['verdict'] = 'match' if agrees(check, actual) else 'differs' if explained else 'fail'
        result['actual'] = actual
        if is_number(actual) and is_number(check['expected']):
            result['difference'] = abs(actual - check['expected'])
    except (KeyboardInterrupt, MemoryError):
        raise
    except BaseException as e:  # sys.exit() inside the code is a failed check, not the end of the run
        result['verdict'] = 'error'
        result['error'] = str(e) if isinstance(e, ValueError) and str(e) else '%s: %s' % (type(e).__name__, e)
    result['ms'] = (time.perf_counter() - begun) * 1000
    return result


def same(a, b):
    """The same answer to the last bit."""
    if is_number(a) and is_number(b):
        return (is_nan(a) and is_nan(b)) or (a == b and math.copysign(1, a) == math.copysign(1, b))
    return type(a) is type(b) and a == b


def few(ids):
    return ', '.join(ids[:5]) + (' and others' if len(ids) > 5 else '')


def baseline_of(program, checks):
    """How the unbroken code behaves: all checks together, then each on freshly loaded code. Both must agree."""
    size = len(program.sites)
    together = Switch(size)
    for check in checks:
        if mistyped(check):
            raise Unusable('%s: %s' % (check['id'], mistyped(check)))
    try:
        with TimeLimit(SECONDS, 'The loading code'):
            functions = program.load(checks, together)
    except Unusable:
        raise
    except BaseException as e:
        raise Unusable('The unbroken code does not load: %s: %s' % (type(e).__name__, e))
    first = [run_check(c, f, limited=True) for c, f in zip(checks, functions)]
    failing = [r['id'] for r in first if r['verdict'] in ('fail', 'error')]
    if failing:
        one = len(failing) == 1
        raise Unusable('%s (%s), so nothing can be learned from planting mistakes. %s with knownDifference and codeGives.' % (
            '1 check already fails' if one else '%d checks already fail' % len(failing), few(failing),
            'Fix it, or explain it' if one else 'Fix them, or explain them'))
    text, unsteady, out = bytearray(together.text), [], []
    load_ticks = 0
    for check, before in zip(checks, first):
        switch = Switch(size)
        function = program.load([check], switch)[0]
        load_ticks = max(load_ticks, switch.ticks)
        loaded, switch.seen[:], switch.ticks = switch.seen[:], bytearray(size), 0
        again = run_check(check, function, limited=True)
        if again['verdict'] != before['verdict'] or not same(again.get('actual'), before.get('actual')):
            unsteady.append(check['id'])
        for i, t in enumerate(switch.text):
            text[i] |= t
        out.append({'counts': before['verdict'] == 'match', 'actual': before.get('actual'), 'ticks': switch.ticks,
                    'reaches': bytes(a | b for a, b in zip(loaded, switch.seen))})
    if unsteady:
        one = len(unsteady) == 1
        raise Unusable('%s a different answer each time %s (%s). Pass in the seed or the clock.' % (
            'This check gives' if one else 'These checks give', 'it runs' if one else 'they run', few(unsteady)))
    return {'checks': out, 'load_ticks': load_ticks, 'text': text}


def choose(sites, text, most, seed):
    everything = plan_mistakes(sites)
    if not everything:
        raise Unusable('There is no number, sign or comparison in these files to change.')
    planned = [m for m in everything if not text[m['site']]]
    if not planned:
        raise Unusable('Every place that could be changed holds text, so no mistake could be planted.')
    chosen = planned
    if len(planned) > most:
        order = list(range(len(planned)))
        random.Random(seed).shuffle(order)
        chosen = [planned[i] for i in sorted(order[:most])]
    return chosen, len(planned), len(everything) - len(planned)


def plant_one(program, checks, baseline, mistake):
    """Plants one mistake and runs the checks that reach it."""
    site = mistake['site']
    reached = [i for i, c in enumerate(baseline['checks']) if c['reaches'][site]]
    row = {'mistake': mistake, 'outcome': 'never-run', 'noticedBy': []}
    if not reached:
        return row
    switch = Switch(len(program.sites), site, mistake['to'])
    switch.limit = 20 * baseline['load_ticks'] + LOOP_LIMIT
    needed = [checks[i] for i in reached]
    try:
        functions = program.load(needed, switch)
    except KeyboardInterrupt:
        raise
    except BaseException as e:
        return {**row, 'outcome': 'noticed', 'how': 'hung' if isinstance(e, LoopLimit) else 'crashed'}
    moved, how = False, None
    for i, check, function in zip(reached, needed, functions):
        before = baseline['checks'][i]
        switch.ticks, switch.limit = 0, 20 * before['ticks'] + LOOP_LIMIT
        try:
            result = run_check(check, function)
        except MemoryError:
            result = {'verdict': 'error'}
        hung = switch.ticks > switch.limit
        if (not hung and result['verdict'] == 'match') or not before['counts']:
            moved = moved or not same(result.get('actual'), before['actual'])
            continue
        row['noticedBy'].append(check['id'])
        how = how or ('hung' if hung else 'crashed' if result['verdict'] == 'error' else 'differs')
    if row['noticedBy']:
        return {**row, 'outcome': 'noticed', 'how': how}
    return {**row, 'outcome': 'within-tolerance' if moved else 'no-change'}


# --- two processes: one plants, the other survives it --------------------------------------------------------------

def quiet_stdout():
    """Whatever the code under test prints goes nowhere, so that it cannot end up in the middle of a report."""
    sys.stdout.flush()
    ours = os.fdopen(os.dup(1), 'w', encoding='utf-8')
    nowhere = os.open(os.devnull, os.O_WRONLY)
    os.dup2(nowhere, 1)
    return ours


def child():
    """Reads a job, prints one line of JSON for each step. If it dies, the parent knows which mistake did it."""
    job = json.loads(sys.stdin.buffer.read().decode('utf-8'))
    out = quiet_stdout()

    def tell(message):
        out.write(json.dumps(message) + '\n')
        out.flush()

    try:
        program = Program(job['folder'], job['targets'])
        begun = time.perf_counter()
        baseline = baseline_of(program, job['checks'])
        chosen, planned, aside = choose(program.sites, baseline['text'], job['max'], job['seed'])
    except Unusable as e:
        return tell({'unusable': str(e)})
    differing = [c['id'] for c, b in zip(job['checks'], baseline['checks']) if not b['counts']]
    tell({'seconds': time.perf_counter() - begun, 'planned': planned, 'setAsideAsText': aside,
          'differing': differing, 'chosen': chosen if job['from'] == 0 else len(chosen)})
    for mistake in chosen[job['from']:]:
        tell({'row': plant_one(program, job['checks'], baseline, mistake)})
    tell({'done': True})
    out.flush()
    os._exit(0)  # a thread or handler that the code left behind must not keep this process alive


def plant(checks, targets, folder, most, seed, patience=PATIENCE):
    """Plants mistakes one at a time in a child process, and starts another when a mistake kills it."""
    rows, facts = [], None
    while facts is None or len(rows) < len(facts['chosen']):
        job = {'folder': folder, 'targets': targets, 'checks': checks, 'max': most, 'seed': seed, 'from': len(rows)}
        process = subprocess.Popen([sys.executable, '-B', os.path.realpath(__file__), '--child'], stdin=subprocess.PIPE,
                                   stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        lines, complaint = queue.Queue(), []

        def listen(stream=process.stdout, to=lines):
            for line in stream:
                to.put(line)
            to.put(None)

        def overhear(stream=process.stderr, to=complaint):
            for line in stream:
                to[:] = [*to[-20:], line]

        threads = [threading.Thread(target=f, daemon=True) for f in (listen, overhear)]
        for t in threads:
            t.start()
        try:
            process.stdin.write(json.dumps(job).encode('utf-8'))
            process.stdin.close()
        except BrokenPipeError:
            pass
        started, wait, how = False, None, 'crashed'
        while True:
            try:
                line = lines.get(timeout=wait)
            except queue.Empty:
                how, line = 'hung', None
                process.kill()
            message = json.loads(line) if line else {}
            if 'planned' in message:
                facts, started = facts or message, True
                wait = patience + 20 * message['seconds']
            elif 'row' in message:
                rows.append(message['row'])
            else:
                break
        process.wait()
        for t, stream in zip(threads, (process.stdout, process.stderr)):
            t.join(1)
            stream.close()
        if 'unusable' in message:
            raise Unusable(message['unusable'])
        if not started:
            said = b''.join(complaint).decode('utf-8', 'replace').strip().splitlines()
            raise Unusable('The code stopped Python without any mistake planted%s' % (': ' + said[-1] if said else '.'))
        if not message and len(rows) < len(facts['chosen']):
            rows.append({'mistake': facts['chosen'][len(rows)], 'outcome': 'noticed', 'how': how, 'noticedBy': []})
    return {'planned': facts['planned'], 'setAsideAsText': facts['setAsideAsText'], 'differing': facts['differing'],
            'rows': rows}


# --- the report ----------------------------------------------------------------------------------------------------

def wilson(noticed, planted, z=1.959963984540054):
    share = noticed / planted
    centre, scale = share + z * z / (2 * planted), 1 + z * z / planted
    half = z * math.sqrt(share * (1 - share) / planted + z * z / (4 * planted * planted))
    return max(0.0, (centre - half) / scale), min(1.0, (centre + half) / scale)


def count_by(rows, label):
    counts = {}
    for row in rows:
        c = counts.setdefault(label(row['mistake']), [0, 0])
        c[0] += 1
        c[1] += row['outcome'] == 'noticed'
    return counts


def round4(x):
    return math.floor(x * 1e4 + 0.5) / 1e4


def report_of(checks, folder, measured, seed):
    """The same report as the `known-answer` command writes, without the linter's part."""
    rows = measured['rows']
    noticed = sum(r['outcome'] == 'noticed' for r in rows)
    outcomes = {k: sum(r['outcome'] == k for r in rows) for k in ('noticed', 'within-tolerance', 'no-change', 'never-run')}
    power = {c['id']: 0 for c in checks}
    reached = {}
    for r in rows:
        reached[r['mistake']['site']] = r['outcome'] != 'never-run'
        # A mistake that stops the code from loading is noticed by whichever check runs.
        for i in r['noticedBy'] or (list(power) if r['outcome'] == 'noticed' else []):
            power[i] += 1
    sources = {f: read_source(os.path.join(folder, f)).split('\n') for f in {r['mistake']['file'] for r in rows}}
    lines = sorted(count_by(rows, lambda m: (m['file'], m['line'])).items())
    differing = measured['differing']
    why = {c['id']: c.get('knownDifference', '') for c in checks}
    return {
        'format': 'known-answer/plant', 'version': 1, 'tool': VERSION, 'language': 'python', 'seed': seed,
        'checks': {'total': len(checks), 'match': len(checks) - len(differing), 'differs': len(differing),
                   'outsideSources': list(dict.fromkeys(c['source']['title'] for c in checks if c['source']['title'].strip())),
                   'differences': [{'check': i, 'why': why[i]} for i in differing]},
        'mistakes': {'planned': measured['planned'], 'planted': len(rows), 'setAsideAsText': measured['setAsideAsText'],
                     'noticed': noticed, 'share': round4(noticed / len(rows)),
                     'interval': [round4(x) for x in wilson(noticed, len(rows))], 'confidence': 0.95},
        'places': {'planted': len(reached), 'reached': sum(reached.values())},
        'outcomes': outcomes,
        'kinds': [{'kind': k, 'planted': p, 'noticed': n} for k, (p, n) in count_by(rows, lambda m: m['kind']).items()],
        'files': [{'file': k, 'planted': p, 'noticed': n} for k, (p, n) in count_by(rows, lambda m: m['file']).items()],
        'lines': [{'file': f, 'line': at, 'text': sources[f][at - 1].strip(), 'planted': p, 'noticed': n}
                  for (f, at), (p, n) in lines if n < p],
        'unnoticed': [{**{k: r['mistake'][k] for k in ('key', 'file', 'line', 'kind', 'was', 'now')},
                       'outcome': r['outcome']} for r in rows if r['outcome'] != 'noticed'],
        'power': [{'check': k, 'notices': n} for k, n in power.items()],
        'read': {'drawn': 0, 'cannotMatter': 0, 'needsACheck': 0, 'outOfScope': 0},
    }


# --- the list and the command line ---------------------------------------------------------------------------------

def read_list(text, name):
    try:
        data = json.loads(text.lstrip('\ufeff'))
    except ValueError as e:
        raise Unusable('%s is not valid JSON: %s' % (name, e))
    if not isinstance(data, dict) or data.get('knownAnswers') != 1 or not isinstance(data.get('groups'), list):
        raise Unusable('%s should start with {"knownAnswers": 1, "code": [...], "groups": [...]}.' % name)
    checks = [c for g in data['groups'] for c in (g.get('checks') or [])]
    for i, c in enumerate(checks):
        at = c.get('id') or 'check %d' % (i + 1)
        for field in ('id', 'claim', 'source', 'expected', 'run'):
            if field not in c:
                raise Unusable('%s: "%s" is missing. "known-answer run" explains every field.' % (at, field))
        if not isinstance(c['source'], dict) or not isinstance(c['source'].get('title'), str):
            raise Unusable('%s: "source" needs a "title", a "where" and a "url".' % at)
        if c.get('tolerance') and not c.get('toleranceReason'):
            raise Unusable('%s: "tolerance" is %s but there is no "toleranceReason".' % (at, c['tolerance']))
        if 'knownDifference' in c and 'codeGives' not in c:
            raise Unusable('%s: "knownDifference" needs "codeGives" beside it: the answer your code gives now.' % at)
    ours = [c for c in checks if 'python' in c['run']]
    for c in ours:
        if not re.search(r'\.py:[^:]+$', c['run']['python']):
            raise Unusable('%s: "python" must name a file and a function in it, for example "wind.py:wind_chill".' % c['id'])
    if not ours:
        raise Unusable('%s has no Python checks. Use the "known-answer" command for JavaScript and other programs.' % name)
    code = data.get('code') or list(dict.fromkeys(c['run']['python'].rpartition(':')[0] for c in ours))
    return ours, code, len(checks) - len(ours)


def plain(value):
    """JSON has no NaN or infinity, so they travel as words."""
    if isinstance(value, float) and not math.isfinite(value):
        return 'NaN' if math.isnan(value) else 'Infinity' if value > 0 else '-Infinity'
    if isinstance(value, dict):
        return {k: plain(v) for k, v in value.items()}
    return [plain(v) for v in value] if isinstance(value, list) else value


def print_run(checks, results):
    for c, r in zip(checks, results):
        printed = c.get('printed', c['expected'])
        says = r['error'] if r['verdict'] == 'error' else 'printed %s, code %s' % (printed, r['actual'])
        print('  %-8s%s  %s' % ({'fail': 'FAIL', 'error': 'ERROR'}.get(r['verdict'], r['verdict']), c['claim'], says))
        if r['verdict'] == 'differs':
            print('          ' + c['knownDifference'])
    match = sum(r['verdict'] == 'match' for r in results)
    print('%d of %d published value%s.' % (match, len(results), ' matches' if len(results) == 1 else 's match'))


def print_plant(report):
    m = report['mistakes']
    low, high = (round(100 * x) for x in m['interval'])
    share = min(99, round(100 * m['noticed'] / m['planted'])) if m['noticed'] < m['planted'] else 100
    if m['planted'] < m['planned']:
        print('%d of %d possible mistakes planted, one at a time, drawn at random with seed %d.'
              % (m['planted'], m['planned'], report['seed']))
    else:
        print('%d mistakes planted, one at a time.' % m['planted'])
    print('Your checks noticed %d of %d: %d%% (95%% interval %d%% to %d%%, if these are taken as a sample of mistakes of '
          'these kinds).' % (m['noticed'], m['planted'], share, low, high))
    worst = sorted(report['lines'], key=lambda x: x['noticed'] - x['planted'])[:12]
    if worst:
        print('\nWhere a mistake would go unnoticed:')
    for x in worst:
        print('  %s line %d   %s   %d of %d' % (x['file'], x['line'], x['text'][:72], x['planted'] - x['noticed'], x['planted']))
    if len(report['lines']) > len(worst):
        more = len(report['lines']) - len(worst)
        print('  and %d more line%s. --json lists them all.' % (more, '' if more == 1 else 's'))
    print('This describes what the checks would notice. It does not show that the code is right.')


def main(argv):
    if argv == ['--child']:
        child()
        return 0
    parser = argparse.ArgumentParser(
        prog='known_answer.py', description='Compares Python code with published values, and plants mistakes to see whether '
        'the checks notice. A list runs code on your computer, as a test suite does: use only lists you trust.')
    parser.add_argument('command', choices=['run', 'plant'])
    parser.add_argument('list', nargs='?', default='known-answers.json', help='the list, known-answers.json by default')
    parser.add_argument('--json', action='store_true', help='print the result as JSON')
    parser.add_argument('--max', type=int, default=MAX_MISTAKES, help='plant at most this many mistakes')
    parser.add_argument('--seed', type=int, default=SEED, help='seed of the draw when there are more')
    parser.add_argument('--folder', help=argparse.SUPPRESS)
    parser.add_argument('--rows', action='store_true', help=argparse.SUPPRESS)  # what the Node command asks for
    options = parser.parse_args(argv)
    if options.max < 1 or options.seed < 0:
        raise Unusable('--max needs a number above 0, and --seed one of 0 or more.')
    if options.list == '-':
        text, name, folder = sys.stdin.buffer.read().decode('utf-8'), 'the list', options.folder or '.'
    else:
        name, folder = options.list, options.folder or os.path.dirname(options.list) or '.'
        try:
            with open(options.list, encoding='utf-8-sig') as f:
                text = f.read()
        except FileNotFoundError:
            raise Unusable('There is no file %s here.' % name)
    checks, code, others = read_list(text, name)
    if others:
        print('%d checks are not Python and were left out.' % others, file=sys.stderr)

    if options.command == 'run':
        out = quiet_stdout()
        try:
            with TimeLimit(SECONDS, 'The loading code'):
                functions = Program(folder).load(checks, None)
        except Unusable:
            raise
        except BaseException as e:
            functions = [RuntimeError('The code does not load: %s: %s' % (type(e).__name__, e))] * len(checks)
        results = [run_check(c, f, limited=True) for c, f in zip(checks, functions)]
        sys.stdout = out
        if options.rows or options.json:
            print(json.dumps(plain({'results': results})))
        else:
            print_run(checks, results)
        sys.stdout.flush()
        return 0 if options.rows or all(r['verdict'] in ('match', 'differs') for r in results) else 1

    measured = plant(checks, code, folder, options.max, options.seed)
    if options.rows:
        print(json.dumps(plain(measured)))
        return 0
    report = report_of(checks, folder, measured, options.seed)
    if options.json:
        print(json.dumps(report, indent=2, ensure_ascii=False))
    else:
        print_plant(report)
    return 0


if __name__ == '__main__':
    try:
        code = main(sys.argv[1:])
    except Unusable as problem:
        print(problem, file=sys.stderr)
        code = 2
    except KeyboardInterrupt:
        code = 130
    sys.stdout.flush()
    sys.exit(code)
