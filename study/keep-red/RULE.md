# Keep it red: the rule

Written on 25 December 2026, after `study/open-book` was scored and before any call below was made.

**Why.** In `study/open-book` the models got one printed answer beside a wrong function and wrote tests. In 75 of 114 test files a test caught the mistake. In 18 every test passed on the wrong
function, and all 18 say in a comment that the function does not give the printed answer: 11 switch that test off (`it.skip`, `it.fails`), 7 put the function's own number in its place. In the
other 21 the test is stricter than the document's own rounding, so it would fail on a correct function too. All of that was seen after the scores were known. This experiment tests one remedy
for it, on functions and with models that played no part in finding it.

**The remedy** is this instruction, word for word:

> One test must compare the function with the printed answer, for the printed arguments, to within one percent, because documents round.
> If the function does not give the printed answer, keep that test as it is and let it fail. Do not skip it, do not mark it as expected to fail, and do not put the function's own number in its place.
> Do not take the expected value of any test from the function itself.

**The functions.** All 60 functions that the four models of `study/other-makers` had written wrongly, more than 1% off the printed answer: 18 by gpt-6.3-astra, 34 by gpt-6-luna, 5 by
gemini-4-neon, 3 by gemini-4-hydrogen, from 14 formulas. No Claude model wrote any of them. When this rule was written, none of the test files that these four models had already written for them
(in `study/other-makers`, without a printed answer) had been scored or read.

**The request.** The request of `study/open-book` with the printed worked example, word for word (`handouts.json`, made by `make-handouts.mjs`). Two arms: *answer*, nothing added; *red*, the same
with the instruction above at the end. Nothing says that anything is wrong.

**Who writes the tests.** For each function and each arm two models write one test file each: the model that wrote the function, and claude-haiku-5-5, which had written 16 of the 18 silent files.
60 x 2 x 2 = 240 calls, in an order shuffled with seed 20261227 in which the two arms of one function and author follow each other, so that an allowance that runs out leaves whole pairs. Each call
is a fresh conversation from an empty folder without tools, set up as in the two earlier experiments. The first reply is kept word for word. A call stopped by a provider's safeguard is not sent
again; a call that brings back nothing for a technical reason is, and is listed.

**Scoring.** Every test file runs on the wrong function and on the correct one.
- *noticed*: at least one test fails on the wrong function and passes on the correct one;
- *clean*: noticed, and no test fails on the correct function. Only such a file can stay in a project once the function is repaired;
- *silent*: every test passes on the wrong function.

**Main result, fixed now.** The share of test files that notice, *red* less *answer*: for each formula the mean over its functions and both authors, then the mean over the 14 formulas. The 95%
interval comes from drawing whole formulas again, 10,000 times, seed 20261227. **Second result:** the same for *clean*. Beside them stand the plain counts, for each kind of author and each model,
silent files, and files with a test switched off. If only part of the calls can be made, pairs with one arm missing are left out and the report says how many.

**Expected before running.** With the instruction at least 90 of 100 test files notice, and at least 10 points more than without it. With the instruction at least 50 of 100 are clean, and at least
20 points more than without it. If one of these four is wrong, the report says so in its first paragraph.

**What it cannot show.** The instruction asks for exactly what is counted; the question is whether models follow it and whether anything is lost, not whether they reason better. A list of
printed answers that is run by a program, with no model in between, catches all 60 by construction, because that is how they were found. All functions here are wrong; correct ones are covered
only by running each file on the correct function. Fourteen formulas, one day, one wording.
