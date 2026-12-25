# The same questions to models of two other makers: what happened

Both expectations held. The two models of OpenAI and the two of Google notice few of their own mistakes, 11 of 81, as the Claude models did (2 of 33). And they notice few of Claude's: 12 of 132 test
files, where the author's own tests had noticed 1 of 99. A model of another maker is not the outside check one might hope for.

## The main results, fixed before running

**1. Their own mistakes.** The same 17 formulas, the same requests, three attempts for each formula and model. For every wrong function the same model wrote one test file.

| | attempts | right | declined | wrong | own mistakes noticed | every test passed |
|---|---|---|---|---|---|---|
| gpt-6.3-astra | 51 | 13 | 15 | 23 | 0 | 21 |
| gpt-6-luna | 51 | 1 | 12 | 38 | 11 | 13 |
| gemini-4-neon | 51 | 23 | 17 | 11 | 0 | 11 |
| gemini-4-hydrogen | 51 | 22 | 20 | 9 | 0 | 9 |
| **all four** | 204 | 59 | 64 | 81 | **11, or 14% [4 to 24]** | 54 |

Expected: under 20%. A mistake is *noticed* if a test fails on the wrong function and passes on the correct one. In square brackets: 95% interval from drawing whole formulas again, 10,000 times.

**2. Another maker's eyes.** Each of the four wrote one test file for each of the 33 wrong functions that Claude models had written (`study/twins`).

| who writes the tests for Claude's 33 wrong functions | noticed |
|---|---|
| the model that made the mistake, three files each | 1 of 99 |
| the other two Claude models | 28 of 66 |
| ... of these claude-opus-5-6 | 20 of 28 |
| the four models of other makers | 12 of 132 |
| ... gpt-6.3-astra, gpt-6-luna, gemini-4-neon, gemini-4-hydrogen | 0, 3, 9 and 0 of 33 |

Averaged over the ten formulas, the other makers' models notice 13 points more than the author [5 to 21]; expected: under 20. For the 20 functions that are more than 1% off it is 18 points
[6 to 31].

**False alarms.** On the 17 correct functions 13 of 68 test files have a test that fails. `check.py` recomputes the counts, averages and intervals without the scoring scripts and finds the same.

## Looked for after the scores were known

*These explain the numbers. They do not test the explanation.*

**Not every catch is about the formula** (`noticed.mjs`, `noticed.json`). In 5 of the 11 files of part 1 the test that fails is about an input of zero or infinity, or about a rounding residue. In 3 of
the 12 of part 2 as well; all three are by gpt-6-luna. That leaves 6 of 81 and 9 of 132.

**Having written the formula helps, and is not enough** (`known.py`). All test files that one model wrote for another model's mistake, 198 by seven models:

| the reader ... | has written the formula correctly in at least one of three attempts | never wrote it correctly |
|---|---|---|
| claude-opus-5-6 | 20 of 22 | 0 of 6 |
| claude-sonnet-5-6 | 7 of 18 | 0 of 6 |
| claude-haiku-5-5 | 1 of 1 | 0 of 13 |
| gemini-4-neon | 7 of 15 | 2 of 18 |
| gemini-4-hydrogen | 0 of 15 | 0 of 18 |
| gpt-6.3-astra | 0 of 10 | 0 of 23 |
| gpt-6-luna | | 3 of 33, all three about an input of zero or infinity |
| **all seven** | **35 of 81** | **5 of 117** |

Two models could write a formula and still noticed none of 25 mistakes in it. Their tests describe the code in front of them.

**Different makers, the same wrong number** (`same_answer.py`, `same-answer.json`; looked for after the functions were written and before any test was scored). Of the 114 wrong functions of all seven
models, 80 are more than 1% off. 17 of these 80 give the same wrong number, to within one in a million, as a function by a model of another maker. They belong to two formulas. In one, gas transfer from
aerated waste water, eight functions by two Claude and two Google models leave out the same factor, the molecular weight of air. Two such models would confirm each other.

## How it was done

The rule and the programs were published and time-stamped before the first call; after eleven calls the run was stopped and started again from zero, as the end of `RULE.md` tells. 485 calls: 204 for the
functions, 68 for tests of correct functions, 81 for tests of the models' own mistakes, 132 for tests of Claude's. Each was a fresh conversation in an empty folder with every tool refused. All brought a
reply on the first try, none was blocked, and the replies were fingerprinted and time-stamped before they were scored.

- In 232 replies a model asked for a tool, was refused and answered without it: 193 of 222 by the Google models, 39 of 263 by the OpenAI models (`tools-asked-for.txt`).
- Seven replies that the program had marked "not runnable" were read. All seven decline in words, and they are counted as declined; the reason stands in `classes.json`.
- The rule says "A fifth maker's program was not signed in". It should say *fourth*: xAI.

## What it does not show

- One version of each model, at the effort its maker's program sets by itself, on one day, in 17 formulas from public documents of the United States.
- The makers' programs put their own instructions in front of every request. We hid what is stored on this computer, not what the programs bring along.
- The request asks for tests and does not say that anything may be wrong. Asked to look for mistakes, the same models might find more.
- The table by reader compares different formulas in its two columns. A formula that a model never wrote correctly may be harder in other ways as well.
- Claude, one of the families compared here, also wrote the programs and this report, under one person's direction. Every reply is in `replies/` for anyone to judge.

## Files

`RULE.md` the rule · `formulas.json`, `right/` the formulas and correct functions · `replies/` every reply · `classes.json` which functions are right · `results.csv`, `readers.csv` one row for each function
and test file · `RESULTS.json` the numbers above · `check.py` the independent recount · `*.sha256.tsr` the outside time stamps
