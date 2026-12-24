"""Every kind of Python syntax that rewriting could damage. `everything()` must answer the same afterwards."""
from __future__ import annotations

import enum
import functools
import math as m
from dataclasses import dataclass, field
from math import cos as cosine
from typing import Dict, List, Optional

Table = Dict[str, List[float]]
LIMIT: float = 10.5
naïve = 3.25; größe = naïve * (2 + 1.5)  # columns are counted in bytes by Python


class Colour(enum.Enum):
    RED = 1
    BLUE = 20


@dataclass
class Point:
    """A docstring with 3.14 in it."""
    x: float = 1.5
    y: float = -2.5
    seen: List[int] = field(default_factory=lambda: [1, 2, 3])
    __private: int = 12

    @property
    def size(self) -> float:
        return (self.x ** 2 + self.y ** 2) ** 0.5

    def move(self, dx: float = 0.25, *, dy: float = 0.75) -> Point:
        self.x += dx
        self.seen[0] += 10
        return Point(self.x, self.y + dy)

    def hidden(self):
        return self.__private * 2


@functools.lru_cache(maxsize=128)
def steps(n: int) -> int:
    total = 0
    for i in range(n):
        if i % 2 == 0 and i != 4 or i > 7:
            total += i // 2
        else:
            continue
    else:
        total -= 1
    while total > 100:
        total -= 13
    return total


def walk(values):
    for v in values:
        yield v * 2 + 1
    got = yield 100
    return got


def text(name: str, n: int = 12) -> str:
    return f'{name:>{n}} {n * 2 + 1:06.2f} {LIMIT!r}' + ' of ' + str(n) + '%03d' % n + "=" * 5 + "%s-%s" % (n, 7)


def aliases():
    a = [1, 2]
    b = a
    a += [3]
    b *= 2
    return b is a, a


def flow(x):
    try:
        with open(__file__, encoding='utf-8') as f:
            first = f.readline()
        if (n := len(first)) > 3 and not x < 0:
            return -n if x else +n
        raise ValueError(-1)
    except (ValueError, OSError) as e:
        return e.args[0] - 5
    finally:
        del x


def everything():
    p = Point()
    q = p.move(0.5, dy=1.25)
    table: Table = {'a': [1.0, 2.0], 'b': [3.0]}
    key, i = 'a', 1
    walker = walk([1, 2.5])
    chain = 1 < 2 <= 2 != 3
    maybe: Optional[int] = None
    nested = [[r * c for c in range(3)] for r in range(3) if r != 1]
    return [
        p, q, p.size, p.hidden(), Colour.BLUE.value, Colour(1), steps(20), steps.cache_info().misses,
        list(walker), text('x'), text(n=3, name='é'), aliases(), flow(0), flow(3), flow(-1),
        table[key][i], table['b'][-1], nested[i][2], nested[-1][0:2], nested[0][::2], chain, maybe is None,
        größe, LIMIT, m.log(8, 2), m.log(8), m.log2(8), m.log10(1000), m.atan2(1, 2), cosine(0.5), round(2.675, 2), round(2.5),
        abs(-3), min(3, 1, 2), max([4, 5]), max('ab', 'cde', key=len), (lambda a, b=2: (a - b) * 3)(5),
        1e3, 0x1F, 0b11, 1_000, 3j * 2, -(2 ** 3), (-2) ** 2, 2 ** -1, 7 // 2 * 2, 7 % 4 - (2 - 5), (1 +
        2) * 3, 10 - (  # a bracket ) in a comment
            4 - 1), ((1 + 2)) * 3, 8 / (4 / 2), not 1 > 2, 1 and 0 or 5, True, None, ..., b'ab' * 2, {1, 2} | {3},
        sorted({'b': 2, 'a': 1}.items(), key=lambda kv: kv[1]), [*range(2), *[7]], {**table}, isinstance(3, int),
    ]
