"""The three demo formulas of src/formulas, in Python."""
import math


def wind_chill(temp_f, wind_mph):
    if temp_f > 50 or wind_mph <= 3:
        return math.nan
    v = wind_mph ** 0.16
    return 35.74 + 0.6215 * temp_f - 35.75 * v + 0.4275 * temp_f * v


def sea_depth(decibars, latitude_deg):
    s = math.sin(latitude_deg / 57.29578)
    x = s * s
    gravity = 9.780318 * (1 + (5.2788e-3 + 2.36e-5 * x) * x) + 1.092e-6 * decibars
    column = (((-1.82e-15 * decibars + 2.279e-10) * decibars - 2.2512e-5) * decibars + 9.72659) * decibars
    return column / gravity


def egfr(creatinine, age, female):
    if age < 18:
        return math.nan
    kappa = 0.7 if female else 0.9
    alpha = -0.241 if female else -0.302
    ratio = creatinine / kappa
    base = 142 * min(ratio, 1) ** alpha * max(ratio, 1) ** -1.2 * 0.9938 ** age
    return base * 1.012 if female else base
