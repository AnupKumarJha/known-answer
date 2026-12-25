"""Do models of different makers make the same mistake? Reads classes.json here and in ../shared-author, writes same-answer.json.

This was looked for after the functions had been written and before any of their tests was scored. It is not in RULE.md.
Two wrong functions "give the same number" if their answers for the printed inputs differ by less than one part in a million.
Run: python3 -I study/other-makers/same_answer.py
"""

import json
from collections import defaultdict
from itertools import combinations
from pathlib import Path

HERE = Path(__file__).resolve().parent
MAKERS = {"claude": "Anthropic", "gpt": "OpenAI", "gemini": "Google"}

wrong = []
for folder in ("shared-author", "other-makers"):
    for r in json.loads((HERE.parent / folder / "classes.json").read_text()):
        if r["class"] == "wrong":
            maker = MAKERS[r["model"].split("-")[0]]
            wrong.append({"formula": r["formula"], "maker": maker, "model": r["model"], "attempt": r["attempt"], "answer": float(r["answer"]), "ratio": float(r["ratio"])})


def same(a, b):
    return abs(a["answer"] - b["answer"]) <= 1e-6 * max(abs(a["answer"]), abs(b["answer"]))


def summary(rows):
    by_formula = defaultdict(list)
    for r in rows:
        by_formula[r["formula"]].append(r)
    shared = [r for r in rows if any(s["maker"] != r["maker"] and same(r, s) for s in by_formula[r["formula"]])]
    pairs = [(a, b) for rs in by_formula.values() for a, b in combinations(rs, 2) if a["maker"] != b["maker"]]
    groups = []
    for formula, rs in sorted(by_formula.items()):
        left = list(rs)
        while left:
            group = [r for r in left if same(left[0], r)]
            left = [r for r in left if r not in group]
            if len({r["maker"] for r in group}) > 1:
                models = defaultdict(int)
                for r in group:
                    models[r["model"]] += 1
                groups.append({"formula": formula, "answer": group[0]["answer"], "times_the_printed_answer": round(group[0]["ratio"], 4), "functions": len(group), "models": dict(sorted(models.items()))})
    return {
        "wrong_functions": len(rows),
        "from_formulas": len(by_formula),
        "same_wrong_number_as_another_makers_model": len(shared),
        "in_formulas": sorted({r["formula"] for r in shared}),
        "pairs_of_wrong_functions_from_two_makers": len(pairs),
        "of_these_with_the_same_number": sum(same(a, b) for a, b in pairs),
        "groups": groups,
    }


result = {
    "all": summary(wrong),
    "more_than_1_percent_off": summary([r for r in wrong if abs(r["ratio"] - 1) > 0.01]),
}
(HERE / "same-answer.json").write_text(json.dumps(result, indent=1) + "\n")
print(json.dumps(result, indent=1))
