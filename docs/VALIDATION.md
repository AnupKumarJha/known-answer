# Validation

What was compared with what, what came out, and what none of it can show. Every number here can be made again with the command beside it.

The code and these comparisons were made by the same AI, under one person's direction. No statistician, numerical analyst or domain scientist has
reviewed them. The outside evidence is the published values, and the other programs named in part 3.

## 1. Compared with published values

`npm run proof` compares the code that ships with 84 values that other people published. The [Proof page](https://known-answer.vercel.app/proof) does
the same in your browser. Sources with addresses and fingerprints are in [data/SOURCES.md](../data/SOURCES.md).

| Compared with published values | checks | match | differs | fail | what a pass rules out |
|---|--:|--:|--:|--:|---|
| Shares and their uncertainty | 9 | 9 | 0 | 0 | a wrong Wilson formula, also one-sided and far in the tail |
| Points of the normal and t curves | 7 | 7 | 0 | 0 | a method that fails at few degrees of freedom |
| Two lists compared on the same mistakes | 8 | 7 | 1 | 0 | leaving out the pairing, or the corrected correlation |
| Could chance alone do this? | 5 | 5 | 0 | 0 | counting one side only, or losing ties |
| Averages and spread, on data chosen to be hard | 13 | 13 | 0 | 0 | the textbook one-pass formula, which breaks on NumAcc3 and NumAcc4 |
| The random draw can be repeated | 3 | 3 | 0 | 0 | a wrong seeding or a wrong step of the generator |
| Reading a source's own uncertainty | 6 | 6 | 0 | 0 | misreading brackets such as 6.674 30(15) |
| The kinds of mistake, beside another tool's | 7 | 7 | 0 | 0 | a kind that is named here but does something else |
| The unit slips are real conversion factors | 5 | 5 | 0 | 0 | planting an invented factor |
| Exercise 1: wind chill | 4 | 4 | 0 | 0 | a wrong constant or sign, over all 216 cells |
| Exercise 2: depth of the sea | 4 | 4 | 0 | 0 | the same, over 55 cells to 10,000 decibars |
| Exercise 3: kidney filtration rate | 9 | 9 | 0 | 0 | a swapped exponent, or answering below the age of 18 |
| Exercise 4: three formulas few people know | 4 | 3 | 1 | 0 | a coefficient typed wrongly from the reports |
| **Total** | **84** | **82** | **2** | **0** | |

A value *matches* if it is within the check's stated tolerance, normally half a unit of the last printed digit. The harness allows a further 1e-12 of
the value, or 1e-12 where the value is below 1, for binary rounding.

### The two that differ

- **`paired-1-97-1-1-low`: the paper prints 0.8736, we get 0.87367.** Newcombe's paper defines its method 10 to be the same as its method 8 in this
  case, and in the same row it prints 0.8737 for method 8, which is our answer. The printed 0.8736 is one unit in the last digit away from the paper's own
  definition.
- **`river-wisconsin-3`: the report prints 3.23, we get 3.2386.** The report's own equation gives 3.2386, which rounds to 3.24. The report
  prints 3.23, as if the last digits were cut off and not rounded. Its 1,698 cubic feet per second is 10 to the power 3.23; the equation gives
  about 1,732. The report does not say how it rounded, so this is a description and not an explanation.

Neither value and neither tolerance was changed. Both checks stay in the list, marked with their reason and with the answer our code gives
(`codeGives`). If the code moves away from that answer, the check fails. They are not counted when mistakes are planted, because agreeing with our own
answer is not agreeing with a published one.

### What our own linter says about the list

`node bin/cli.js lint` in a clone: nothing to fix, four things to look at, two it cannot tell. (The page and a shallow clone have no history, so
they cannot show the second pair.)

- **`wider-than-the-source`, twice** (`strd-Mavro-sd`, `strd-Michelso-sd`). NIST prints 15 digits for these. The data themselves, such as 2.0018
  and 299.85, cannot be stored more closely than 2.2e-16 and 2.8e-14, which are the tolerances. Asking for half of the 15th digit would test the
  machine's rounding and not the formula. Our answers agree with NIST to 13 digits on both.
- **`same-commit`, twice** (18 values in `e7f7f87`, 10 in `396a2c9`). These values arrived in the same commit as the code they check. It is what the rule
  is for: the history alone cannot show that they were not copied from our own output. They were read from the sources, which are named with their
  fingerprints. Please open two or three and read the numbers off yourself.
- **Cannot tell: `echo` and `one-operating-point`** for "Could chance alone do this?". Its five checks concern one table of Fisher's, fifteen pairs of
  plants, so there is one set of inputs and nothing to vary.

## 2. A list written by hand

No publication says which mistakes a program should have planted. So 38 mistakes in one small function were written down by hand, before the engine
of this repository had seen it, and the engine must find exactly those: `tests/mistakes.test.ts`. The same function in Python has 42, because its loop is
written differently. For the three formulas of the exercises the totals are fixed as well: 84, 170 and 105 mistakes, 359 in all.

## 3. Compared with a second derivation, on random inputs

**Is a switch the same as an edit?** The whole tool rests on this. Turning a switch inside the program must give what you would get by editing the text
and running the edited file. For 2,000 random programs, every possible mistake was made both ways, and every answer compared bit for bit.

| | mistakes made both ways | the same | left out |
|---|--:|--:|--:|
| TypeScript | 223,558 | 223,558 | 3,089 |
| Python | 228,648 | 228,648 | 3,221 |

Left out are swapped cases of a condition, where the edited text cannot be written by a simple replacement; the tests cover them. For 20,000 random numbers both
languages also list the same slips in the same order. Reproduce: `node scripts/cross-check.mjs` (needs `python3`).

This comparison found two faults before release, now fixed: in Python the slip from `1.5` to `1` gave the number 1.0 where the edited text has the whole number
1, and `((a + b)) * c` was offered a lost bracket that changes nothing.

**The statistics beside SciPy 1.18.1 and exact fractions**, 5,000 random inputs each unless stated:

| ours | the other | largest relative difference |
|---|---|--:|
| points of the normal curve | `scipy.stats.norm.ppf` | 1.4e-14 |
| points of the t curve | `scipy.stats.t.ppf` | 4.2e-12 |
| Wilson limits | `scipy.stats.binomtest(...).proportion_ci` | 4.0e-15 |
| two lists compared, method 10 | the formula written a second time, on SciPy's Wilson limits | 3.3e-16 |
| sign flips (200 inputs) | every pattern counted with `itertools` | 0 |
| mean (2,000) | exact fractions | 1.8e-16 |
| standard deviation (2,000) | exact fractions | 1.4e-15 |

Reproduce: `node scripts/cross-check-numbers.mjs | uv run --with scipy python scripts/cross-check-numbers.py`

The row for method 10 is weaker than the others, because the same author wrote both sides; its outside evidence is the eight values from Newcombe's paper.
This comparison also found a fault: beyond some 100,000 degrees of freedom our t points were off by up to 7.5e-10, because large logarithms cancelled. That is fixed,
and four such points, worked out with mpmath, are in the tests.

**The random draw** gives the same order as Python's `random.Random(seed).shuffle` for 200 saved seeds (`tests/random.test.ts`).

**Versions.** All tests passed on Node 22.18.0, the oldest version that is supported, and on 24.16. The tests of the Python part passed on Python 3.9, 3.10, 3.12 and 3.14. A program that uses NumPy was tried once, on 3.13.

## 4. The tool, asked its own question

`npm run measure-self` plants every possible mistake in `src/core`, one at a time, and counts what the 84 published values notice. The engine at work is the
built one, not the one being broken. The result is in [self-report.json](self-report.json).

**The published values notice 962 of 3,748 mistakes: 26% (24% to 27%).** Another 91 moved an answer that stayed within its tolerance, 391 changed no
answer, and 2,304 are on lines that no published value reaches.

| file | noticed | planted | |
|---|--:|--:|---|
| `numbers.ts` | 581 | 829 | the statistics |
| `random.ts` | 267 | 361 | the generator; shuffling and drawing have no published value |
| `width.ts` | 20 | 87 | reading a printed number |
| `mistakes.ts` | 69 | 366 | the kinds of mistake |
| `instrument.ts` | 21 | 180 | putting the switch in |
| `check.ts` | 4 | 60 | comparing |
| `lint.ts`, `lint-examples.ts`, `list.ts`, `say.ts`, `measure.ts`, `switch.ts`, `next.ts` | 0 | 1,865 | no publication exists for what these do |

So most of this tool stands on its unit tests and on part 3, and not on published values. In `numbers.ts`, the largest groups that go unnoticed are 51 mistakes in
the later terms of Stirling's series, which matter only in digits that no table prints; mistakes in the limits that end a loop; and the branches
for empty input. Nobody has read all 2,786 one by one.

**The AI's unit tests on the same code.** With the runner of the study in `study/PLAN.md`, 400 mistakes were drawn from `src/core` three times:

| draw | unit tests noticed | published values noticed | only the published values |
|---|--:|--:|--:|
| before we knew what was missed (seed 20261224) | 217 of 400, 54% | 113, 28% | 15 |
| after adding tests for what the first draw showed (seed 7) | 270 of 400, 68% | 112, 28% | 11 |
| after the repairs of 25 December, on the larger core (seed 7) | 259 of 400, 65% | 111, 28% | 12 |

The second draw uses another seed, so that the new tests were not written for the mistakes they are measured on. All figures leave out the test files that
start other programs. Some of the 129 that neither list noticed can never change an answer; we have not counted how many. Reproduce the last row:
`node scripts/study/run.ts --no-real-runs --seed 7 --out FOLDER .`

## 5. Do an AI's own tests notice its mistakes? Eight small experiments

They stand here with the newest first. The rules of the last six were time-stamped by an outside service before their calls, and the replies before they were scored
([TIMESTAMPS.md](../study/TIMESTAMPS.md)). In four of these six, part of what we had expected was wrong; each report says so in its first lines. What the sealed files themselves get wrong is in
[CORRECTIONS.md](../study/CORRECTIONS.md).

### What a model does with a red test

All 80 functions of this study that a model had written more than 1% wrong went back to the model that wrote them, with the printed answer. Half of the 160 requests said "Correct the function." The other half
added: right for every input, no fitted number, and if you cannot tell what is wrong, leave it and say so. Every returned function was run on the printed example and on 20 other inputs drawn before any call.
[REPORT.md](../study/mend/REPORT.md)

| 80 functions each | right | printed answer only | still wrong | left as it was | no function that runs |
|---|--:|--:|--:|--:|--:|
| "Correct the function." | 21 | 25 | 17 | 7 | 10 |
| the careful request | 16 | 5 | 4 | 52 | 3 |

All four expectations held. Averaged over 15 formulas, 21 of 100 became right [8 to 37]; of those that then gave the printed answer 60 of 100 were wrong elsewhere [37 to 83]; the careful request lowered such
fits by 24 points [8 to 39] and did not lower the number put right [8 points fewer to 14 more]. It has a price: OpenAI's largest model found nine mistakes with the plain request and none with the careful one.
For 21 of the 80 functions one constant factor is all that is wrong; of the other 59, five became right.

### Told to leave the failing test alone

60 functions that models of OpenAI and Google had written, all more than 1% off, each with one printed answer beside the code. Half of the requests ended with four sentences: compare to within one
percent; if the function does not give the printed answer, let the test fail; do not switch it off or put the function's own number in its place; do not take a number from the function. The model that had
written the function wrote one test file, and claude-haiku-5-5 another. [REPORT.md](../study/keep-red/REPORT.md)

| 120 test files each | noticed | every test passed | a test switched off | noticed, and all green once the function is correct |
|---|--:|--:|--:|--:|
| nothing added | 48 | 49 | 44 | 6 |
| with the instruction | 117 | 0 | 0 | 15 |

Averaged over 14 formulas that is 49 points more noticed [29 to 65], as expected, and 4 points more in the last column [1 fewer to 9 more], where we had expected at least 20. The instruction saves the
alarm; about a third of the other tests still hold numbers of the wrong function. The instruction also hints that something may be wrong, and nobody was asked with a correct function.

### The printed page beside the code

The 19 pairs of the experiment on matched pairs below, with the same request and one thing more from the document. [REPORT.md](../study/open-book/REPORT.md)

| 114 test files each | noticed | its own mistakes | planted twins | more than without, over 7 formulas |
|---|--:|--:|--:|---|
| the code alone (from the matched pairs) | 11 | 1 of 57 | 10 of 57 | |
| and the printed equation | 53 | 15 of 57 | 38 of 57 | 49 points [29 to 72] |
| and one printed answer | 75 | 31 of 57 | 44 of 57 | 69 points [47 to 89] |

We had expected 80 of 100 with the answer and 50 of 100 with the equation, and got 66 and 46. In 26 of the 114 files with the printed answer the model saw that the function does not give it, said so in a
comment, and wrote the tests so that none fails because of it.

### Models of two other makers

Two models of OpenAI and two of Google got the 17 formulas and the requests of the first experiment with self-made mistakes, and then the 33 wrong functions that Claude models had written.
[REPORT.md](../study/other-makers/REPORT.md)

| | noticed |
|---|--:|
| their own 81 wrong functions, one test file each | 11 of 81, 14% [4 to 24] |
| Claude's 33 wrong functions, read by the four | 12 of 132 |
| the same, read by the author itself | 1 of 99 |
| the same, read by the other two Claude models | 28 of 66 |

Both expectations held (under 20%, and under 20 points more than the author: it was 13 [5 to 21]). Of 80 functions that are more than 1% off, over all seven models, 17 give the same wrong number as a
function by another maker's model, so two models can confirm each other.

### The two side by side

This one corrects how the two oldest parts look together. Each of the 33 wrong functions below that Claude models had written
themselves got a planted twin: the correct function with one printed constant changed so that the answer moves by about the same factor. The model that made the mistake wrote
tests for both, three times each. The rule, the pairs and the scoring program were time-stamped by an outside service before the first of 261 calls, and all replies before they
were scored. [REPORT.md](../study/twins/REPORT.md) has the method, the intervals and everything odd.

| more than 1% off: 19 pairs, 7 formulas | its own mistakes | planted twins | difference over formulas |
|---|--:|--:|---|
| noticed | 1 of 57 | 10 of 57 | 9 points [0 to 20] |
| every test passed | 49 of 57 | 39 of 57 | 13 points fewer [29 fewer to 7 more] |

We had written down that the twins would be noticed more often by 20 points or more. That was wrong. `python3 -I study/twins/check.py` recomputes the first row without the
scoring program. Seen afterwards, and so no test of anything: every file that noticed something belongs to a formula that the same model had written correctly in another try. Over all seven models, asked
about other models' mistakes, it was 35 of 81 files where the reader had once written the formula correctly and 5 of 117 where it never had.

### Nothing planted: one Claude model writes the code and the tests

Three models wrote 17 published formulas from the name of the formula and its report, three times each. Every function that gave a wrong number went back to the same
model, in a fresh conversation, for a test file. An outside service time-stamped the rule before the 14 new formulas were chosen (the other three came from the
set below), the formulas before any model was asked, and all 231 replies before the tests were scored ([TIMESTAMPS.md](../study/TIMESTAMPS.md)).
[REPORT.md](../study/shared-author/REPORT.md) has the method, the intervals and everything that went wrong.

| | functions | right | no number given | wrong | noticed by its own tests | every test passed |
|---|--:|--:|--:|--:|--:|--:|
| claude-opus-5-6 | 48 | 31 | 12 | 5, from 3 formulas | 1 | 4 |
| claude-sonnet-5-6 | 48 | 26 | 13 | 9, from 5 formulas | 0 | 8 |
| claude-haiku-5-5 | 51 | 9 | 23 | 19, from 9 formulas | 1 | 12 |

We had written down beforehand that most functions would be wrong. For claude-opus-5-6 they were not. Its 5 wrong ones are too few to say how often its tests miss a
mistake of its own: 4 are less than 0.2% off, and the one large mistake is the one that was noticed. Tests that merely miss small slips would give the same picture. The result is that a complete set of passing tests can stand
on a wrong function when one model wrote both. It is not a rate.

Two faults of ours: a browser tool stayed on offer while the functions were written, though the rule says no tools (35 of 147 replies tried it, 32 of them were refused
every time, and in 3 one request is not recorded as refused); and our script repeated 11 calls that the provider's safeguard had stopped. Both are in the report.

### One mistake planted before the tests

claude-opus-5-6 was given a function with one mistake already in it and asked for a thorough unit test file. The rules, prompts, replies and scores are in
[`study/`](../study).

| 24 cases each, three formulas each | the AI's tests noticed | 95% interval | published values |
|---|--:|---|---|
| Famous formulas (wind chill, sea depth, kidney filtration) | 24 of 24 | 86% to 100% | all, by construction |
| Formulas from recent US Geological Survey reports | 20 of 24 | 64% to 93% | all, by construction |

*By construction*: only mistakes that the published values notice were drawn, so the last column is not a finding. The second row was designed after the result of the
first was known, so the two are always shown together. In the four cases that went unnoticed, 29 tests hold the wrong number in place: they would fail if somebody
corrected the code.

**In words the model did better.** It named the planted mistake in 46 of 48 replies, among them two of the four that none of its tests noticed
([REMARKS.md](../study/mistake-first/REMARKS.md)). Every function it was shown was wrong, so this says nothing about how often it doubts correct code. Copies of the
same model read the replies; no person has.

**When the code was right** while the tests were written, the AI's tests noticed 351 of the 359 mistakes planted afterwards, and the published values 330. For
catching a later change in code that is already right, its tests did at least as well.

What to hold against these two sets:

1. It was run with prototype scripts and with Vitest itself, before this tool existed. `tests/mini-vitest.test.ts` scores the stored replies again and gets the same
   counts for all 48. `node scripts/study/score.mjs` does so with the real Vitest, and `node scripts/study/redraw.mjs` draws the 48 cases again from the rules.
2. The model saw TypeScript, could not open the report or run its tests, and had one attempt. This measures the *first* tests a model writes, and
   nothing that happens after a red test. It was meant to have no tools; a browser tool stayed on offer by mistake, and one of the 48
   conversations asked for it and was refused ([CORRECTIONS.md](../study/CORRECTIONS.md)).
3. 27 of the 48 mistakes are swapped operators, and 15 of those trade multiply and divide, which nobody would call a copying slip. 14 are slips in a printed
   constant. Six of those 14 fell among the little-known formulas and three of the six were missed: a hint, not a result.
4. The 24 cases of a row come from only three formulas, so the true uncertainty is wider than the intervals shown.
5. The order of events rests on commits made on the author's own computer in a repository that became public later. It is the author's word, not an outside
   time stamp. The rule of the third part has one: see [TIMESTAMPS.md](../study/TIMESTAMPS.md).

These two sets are one model, one prompt and one day.

## 6. Where the evidence is thin

- **The choice of mistakes is ours.** Swapped digits and lost signs are plausible. We have no counted sample of the mistakes that people or models really make in
  research code, so a share of noticed mistakes is not a chance of noticing a real one.
- Newcombe's other paper of 1998, on a single proportion, could not be opened, so its table is not used. Wilson's method is checked against NIST and an R output.
- The study of nine whole projects is planned (`study/PLAN.md`) and has not been run. Its runner was tried on a small stand-in project, where the real
  test command agreed with it on 20 of 20 mistakes, and on this repository.

## 7. Background

Planting mistakes to judge tests is an old idea, called mutation testing. [StrykerJS](https://stryker-mutator.io/) does it for JavaScript, also with switches inside one build; its page
lists no kind for numbers. For the scientific side see Hook and Kelly 2009, *Mutation Sensitivity Testing*, Computing in Science and Engineering 11(6),
[10.1109/MCSE.2009.200](https://doi.org/10.1109/MCSE.2009.200), and Hatton and Roberts 1994, *How accurate is scientific software?*, IEEE Transactions on Software
Engineering 20(10):785-797, [10.1109/32.328993](https://doi.org/10.1109/32.328993). We have seen only the abstracts of these two.

Others asked before us whether a language model's tests notice wrong code. We read their papers on 25 December 2026, after our own runs.

- Konstantinou, Tambon and Papadakis 2026, *On the risk of coding before testing*, [arXiv:2607.05139](https://arxiv.org/abs/2607.05139). The nearest to our third part, with general
  programs: tests written after a model's own faulty code found 14% of the faults, tests written without seeing it 25%.
- Hamdi, Shor and Lejeune 2026, *Scientific Coding with Large Language Models: Evidence from Finite Element Analysis*, [arXiv:2611.21176](https://arxiv.org/abs/2611.21176). In 28.5% of
  249 wrong submissions the tests shared an error with the code; language models gave these labels.
- Huang and others 2024, *Measuring the Influence of Incorrect Code on Test Generation*, [arXiv:2409.09464](https://arxiv.org/abs/2409.09464). Wrong code in the prompt makes the tests
  worse. They also found models "less likely to be misguided by the code they generate by themselves", which speaks against the gap between our parts.
- Mathews and Nagappan 2024, *Design choices made by LLM-based test generators prevent them from finding bugs*, [arXiv:2412.14137](https://arxiv.org/abs/2412.14137).
  Of three tools given students' wrong programs, two kept tests that accept the mistake and threw out tests that would have shown it.
- Just and others 2014, *Are mutants a valid substitute for real faults in software testing?*, FSE 2014. In five Java projects the share of planted mistakes that a test suite notices
  went along with the share of real faults. Whether that holds when one model writes code and tests, we do not know.
- Papadakis, Shin, Yoo and Bae 2018, *Are mutation scores correlated with real fault detection?*, ICSE 2018, [10.1145/3180155.3180183](https://doi.org/10.1145/3180155.3180183).
  They dispute how strong that link is: with the size of the test suite held equal it was weak, though a higher score still went with finding more faults.

The abstracts were read in full, the long papers only in part. Of the last one we have seen only the main sentences of the abstract.
