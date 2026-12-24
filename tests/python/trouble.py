"""Code that a mistake can hang, stop or exhaust."""
import os
import sys

print('this must not end up in the report')


def steps(n):
    i, total = 0, 0
    while i < n:
        try:
            i += 1
        except Exception:
            pass
        total += i
    return total


def asleep(n):
    if n > 1000:
        sum(range(10 ** 13))  # out of the loop guard's sight
    return n


def gone(n):
    if n > 1000:
        os._exit(3)
    return n


def leaves(n):
    if n != 5:
        sys.exit('bye')
    return n


def deep(n):
    return 0 if n == 0 else 1 + deep(n - 1)


def called(function, n):
    return function(n * 100) / 100


def asleep_at_500():
    return called(asleep, 5)


def gone_at_500():
    return called(gone, 5)
