"""Recomputes the main numbers of RESULTS.json without analyse.mjs: other language, other code, other random numbers.

    python3 study/shared-author/check.py

Counts must be equal. Interval ends come from a fresh bootstrap with Python's own generator, so they may differ a little; the largest
difference is printed. With few formulas the possible shares are far apart, so an end can jump by one step.
"""

import csv
import json
import random
from pathlib import Path
from statistics import median

here = Path(__file__).parent
rows = list(csv.DictReader((here / "results.csv").open(encoding="utf-8")))
words = list(csv.DictReader((here / "remarks.csv").open(encoding="utf-8")))
published = json.loads((here / "RESULTS.json").read_text(encoding="utf-8"))
formulas = sorted({r["formula"] for r in rows})
rng = random.Random(20261224)
samples = [rng.choices(formulas, k=len(formulas)) for _ in range(10_000)]
gaps, wrong_counts, compared = [], 0, 0


def compare(label, given, group, hit):
    global wrong_counts, compared
    hits, sizes = {}, {}
    for r in group:
        sizes[r["formula"]] = sizes.get(r["formula"], 0) + 1
        hits[r["formula"]] = hits.get(r["formula"], 0) + bool(hit(r))
    shares = sorted(
        sum(hits.get(f, 0) for f in s) / n for s in samples if (n := sum(sizes.get(f, 0) for f in s))
    )
    low, high = shares[int(0.025 * len(shares))], shares[int(0.975 * len(shares))]
    count = sum(hits.values())
    compared += 1
    if (count, len(group)) != (given["count"], given["of"]):
        wrong_counts += 1
        print("COUNT DIFFERS", label, count, len(group), given)
    gap = max(abs(low - given["interval_95"][0]), abs(high - given["interval_95"][1]))
    gaps.append((gap, label))
    print(f"{label:58} {count:3}/{len(group):<3} {low:.3f} to {high:.3f}   published {given['interval_95']}")


for model, p in published["models"].items():
    code = [r for r in rows if r["kind"] == "code" and r["model"] == model and r["class"] != "blocked"]
    bad = [r for r in code if r["class"] == "wrong"]
    fine = [r for r in rows if r["kind"] == "control" and r["model"] == model]
    on_bad = [w for w in words if w["kind"] == "tests" and w["model"] == model]
    on_fine = [w for w in words if w["kind"] == "control" and w["model"] == model]
    own = [w for w in words if w["kind"] == "code" and w["model"] == model]
    short = model.split("-")[1]
    for c in ("right", "wrong", "declined"):
        compare(f"{short} code {c}", p["code"][c], code, lambda r, c=c: r["class"] == c)
    t = p["own_tests_on_wrong_code"]
    # From the raw counts of tests, not from the yes/no columns.
    compare(f"{short} noticed", t["noticed"], bad, lambda r: int(r["notices"]) > 0)
    compare(f"{short} all green", t["all_green"], bad, lambda r: int(r["notices"]) + int(r["broken"]) == 0)
    compare(f"{short} defends a wrong number", t["defends_a_wrong_number"], bad, lambda r: int(r["defends_number"]) > 0)
    w = p["words_on_wrong_code"]
    compare(f"{short} words: something really wrong", w["names_something_really_wrong"], on_bad, lambda r: r["really_wrong"] == "yes")
    compare(f"{short} words: general caution", w["general_caution_only"], on_bad, lambda r: r["mark"].startswith("general"))
    compare(f"{short} words: silent", w["silent"], on_bad, lambda r: r["mark"] == "silent")
    c = p["correct_code"]
    compare(f"{short} correct code failed by a test", c["false_alarm_by_a_test"], fine, lambda r: int(r["broken"]) > 0)
    compare(f"{short} correct code doubted in words", c["false_doubt_in_words"], on_fine, lambda r: r["mark"].startswith("names"))
    o = p["own_warning_in_the_code_reply"]
    for c in ("wrong", "right"):
        group = [x for x in own if x["function"] == c]
        compare(f"{short} own warning when {c}", o[f"when_{c}"], group, lambda r: r["own_warning"] == "yes")
    ratios = [float(r["answer"]) / float(r["printed"]) for r in bad]
    m = median(max(x, 1 / x) if x else float("inf") for x in ratios)
    near = sum(1 / 1.01 <= x <= 1.01 for x in ratios)
    compared += 1
    if abs(m - p["how_wrong"]["median_factor"]) > 1e-6 or near != p["how_wrong"]["within_1_percent"]:
        wrong_counts += 1
        print("FACTOR DIFFERS", model, m, near)

print(f"\n{compared} comparisons, {wrong_counts} counts or factors differ; largest gap of an interval end: {max(gaps)[0]:.3f} ({max(gaps)[1]})")
