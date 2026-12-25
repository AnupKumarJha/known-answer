# A mistake of its own beside a planted one: what happened

We expected Claude's tests to notice planted mistakes more often than the model's own by 20 points or more, and that was wrong: the difference is 9 points (95% interval 0 to 20). In the
formulas where these models slip, their tests notice little, whoever made the mistake: 1 of 57 test files noticed a mistake of the model's own, and 10 of 57 noticed a planted one that
moves the answer about as far.

**What this changes.** Earlier we reported 44 of 48 planted mistakes noticed and 2 of 33 of the models' own. Side by side, that looks as if a model were blind to its own mistakes. This
experiment was built to test that reading, and most of the gap turns out to have other causes. The 48 were slips like a lost digit or a wrong sign, read by the largest model, half of
them in famous formulas. The 33 come from ten formulas in public handbooks and reports, and 19 of them were written and tested by the smallest model.

**The pattern we did not expect**, found after the scores were known: all 12 test files that noticed anything, in either half, belong to formulas that the same model had once written
correctly in another try. In the formulas it had never written correctly, 0 of 126 did. **The tests notice only what the model already knows.**

## How it was done

The rule (`RULE.md`), the pairs and the scoring program were published and time-stamped by an outside authority before the first call. Each of the 33 wrong functions that Claude models
had written got a planted twin: the correct function with one printed constant changed, so that the answer moves by about the same factor. For 32 of the 33 a twin exists. The model that
made the mistake wrote tests for its own function and for the twin, three times each, in fresh conversations, without being told that anything was wrong. A mistake is *noticed* if a test
fails on the wrong function and passes on the correct one; *silent* means that every test passed on the wrong function. All 261 calls brought a reply on the first try.

## The main result, fixed before running

Pairs whose own mistake is more than 1% off the printed answer: 19 pairs, 7 formulas, 57 test files on each side.

| | its own mistakes | planted twins | difference, averaged over formulas |
|---|---|---|---|
| Noticed | 1 of 57 | 10 of 57 | 9 points [0 to 20] |
| Silent: every test passed | 49 of 57 | 39 of 57 | 13 points fewer [29 fewer to 7 more] |
| At least one test failed, for whatever reason | 8 of 57 | 18 of 57 | 13 points [-7 to 29] |

In square brackets: 95% interval from drawing whole formulas again, 10,000 times. `check.py` recomputes the first row from `results.csv` with every possible draw and gets the same. With all
32 pairs, small mistakes included, 1 of 96 and 11 of 96 were noticed: 9 points [0 to 18].

**Model by model**, which the rule names as an addition and not as the main result:

| more than 1% off | pairs | its own mistakes noticed | planted twins noticed |
|---|---|---|---|
| claude-haiku-5-5 | 13 | 0 of 39 | 0 of 39 |
| claude-sonnet-5-6 | 5 | 0 of 15 | 7 of 15 |
| claude-opus-5-6 | 1 | 1 of 3 | 3 of 3 |

## When another model reads

Each of the other two models also wrote one test file for the same wrong functions.

| who writes the tests, more than 1% off | noticed |
|---|---|
| claude-opus-5-6, for mistakes of the two smaller models | 17 of 19 |
| claude-sonnet-5-6, for mistakes of the other two | 7 of 15 |
| claude-haiku-5-5, for mistakes of the two larger models | 0 of 6 |
| the author itself, three tries for each of the 20 functions | 1 of 60 |

The largest model did more than fail the function. It wrote down the published equation and named what was wrong, and in 12 of its 28 files it says that the equation came from memory, for
example: "The equation and coefficients here were written from memory of the report: check them against TP 81-5 before changing the code." Of mistakes within 1% it noticed 3 of 9.

## Two things we looked for afterwards

*These were not in the rule. They explain the scores; they do not test the explanation.*

**Can the model recall the formula at all?** (`known.py`) In the study before this one every model had three tries at each formula. More than 1% off, own mistakes and twins:

| in another try the same model had it | pairs | its own mistakes noticed | planted twins noticed |
|---|---|---|---|
| right | 6, from 3 formulas | 1 of 18 | 10 of 18 |
| never right | 13, from 6 formulas | 0 of 39 | 0 of 39 |

So the 9 points of the main result are an average over two different situations. Where the model cannot recall the formula nothing is noticed, and no difference could show. Where it can, the
twins are noticed far more often than its own mistakes, which is what we had expected for all of them. That rests on six pairs from three formulas, and it was seen afterwards. It is a reason
for a larger study that measures first what a model can recall. It is not a result.

**Where do the tests get their numbers from?** (`copied.py`, `copied.csv`) Where the wrong function holds a number that the correct one does not, we looked for that number in the test file. For
mistakes of more than 1% it stood there in 51 of 51 files for the models' own mistakes and in 57 of 57 for the twins; counting only numbers with three or more digits, which seldom turn up by
chance, in 26 of 27 and 36 of 36. One twin sets gravity to 30 instead of 9.8, and the tests for it work out their expected values with 30. All 10 files that did notice a twin also held
the correct number, which stood nowhere in the code: the model must have remembered it.

Both fit one plain explanation: the tests take their expected values from the code in front of them, unless the model remembers the published formula well enough to object.

## What this shows and does not show

It shows that for these formulas a passing test file by the same model says very little about whether the function is right, and that this holds for planted mistakes too. It does not show
that the origin of a mistake never matters. It gives no rate for everyday programming. The printed worked examples would have caught all 33, but that is no result either, because they are
how the mistakes were found. The mistakes come from ten formulas, seven of them behind the main result; thirteen of the nineteen pairs are of one model. The two functions of a pair
differ in more than the mistake: the model wrote one, the other follows the document. Three sizes of one family are not three independent witnesses. Everything here was planned, run, scored
and written by Claude under the direction of the maintainer, and no other person has checked it.

## Everything odd

- One pair is missing: a Haiku function returns 0 for every snow density, and no constant can move the answer that far.
- Some twins look odd to anybody who reads them, such as gravity 30, or a molecular weight of air of 1. Chance chose them and the rule forbids exchanging them. If anything this makes
  twins easier to notice.
- The same mistake can stand behind several pairs: one formula for rising water at a coast was missed in the same small way by all three models. The interval draws whole formulas for that
  reason, and the main result leaves out pairs within 1%.

The counts and intervals come from `RESULTS.json`, which `score.mjs` computes from `results.csv`. Every failing test, with its message, is in `failing-tests.json`; every reply is in `replies`.
