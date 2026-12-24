from .inner.scale import FACTOR

CALLS = []


def area(side):
    CALLS.append(side)
    if len(CALLS) > 1:
        return -1.0  # a copy left over from an earlier mistake would answer this
    return side * side * FACTOR
