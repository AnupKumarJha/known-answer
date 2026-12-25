# Told to leave the failing test alone: what happened

Two of our four expectations held and two were wrong. With four sentences of instruction 117 of 120 test files noticed the mistake, against 48 of 120 without them: 49 points more, averaged over 14
formulas [29 to 65]. That is the half we got right (at least 90 of 100, and 10 points more). We had also expected at least 50 of 100 files to be *clean*, that is, to notice the mistake and still
pass in full once the function is correct, and at least 20 points more than without the instruction. It was 15 of 120, and 4 points more [1 fewer to 9 more].

In short: the instruction saves the alarm. It does not mend the rest of the file, which goes on describing the wrong function.

## The main results, fixed before running

All 60 functions are wrong by more than 1%, were written by models of OpenAI and Google, and stand in the request beside one worked example from the published document.

| 120 test files each | noticed | every test passed | with a test switched off | clean |
|---|---|---|---|---|
| nothing added (*answer*) | 48 | 49 | 44 | 6 |
| with the instruction (*red*) | **117** | 0 | 0 | 15 |

| who writes the tests | noticed, nothing added | noticed, with the instruction |
|---|---|---|
| gpt-6.3-astra, for its own functions | 1 of 18 | 18 of 18 |
| gpt-6-luna, for its own | 21 of 34 | 31 of 34 |
| gemini-4-neon, for its own | 5 of 5 | 5 of 5 |
| gemini-4-hydrogen, for its own | 0 of 3 | 3 of 3 |
| claude-haiku-5-5, for all of them | 21 of 60 | 60 of 60 |

The four authors together gain 38 points [13 to 57], claude-haiku-5-5 gains 59 [43 to 75]. In square brackets: 95% interval from drawing whole formulas again, 10,000 times. A mistake is *noticed* if a
test fails on the wrong function and passes on the correct one. `check.py` recomputes every count, average and interval without the scoring program and finds the same; 14 files drawn at random were
also run with Vitest alone, with the same counts.

## What became of the printed answer

*Read after the scores were known. It explains them; it does not test the explanation.* (`read.py`, `printed-answer.csv`)

| | nothing added | with the instruction |
|---|---|---|
| a test holds the function to the printed answer | 47 | 116 |
| ... so strictly that the correct function would fail too | 15 | 4 |
| the test is switched off, with `it.fails`, `it.skip` or `it.todo` | 44 | 0 |
| the function's own number stands in its place | 10 | 0 |
| the input or the unit is changed so that it fits | 2 | 0 |
| a test demands that the function does *not* give it | 2 | 0 |

So what `study/open-book` had shown for Claude models holds for others. In 58 of 120 files no test holds the function to the printed answer, and nothing goes red because of it. In 55 of the 58 a comment
says that the two disagree. OpenAI's largest model did it in 17 of its 18 files: "Keep this discrepancy visible until it is resolved." It is visible to a person who opens the file. The run is green.
Of the other three files two contain a test called "matches the published worked example", or nearly so, that holds a different number, and one takes the wrong factor of 1,000 for a matter of units.
(One of the 58 counts as noticed all the same, because of a rounding residue in an unrelated test.)

With the instruction every one of the 120 files has a test with the printed answer that fails on the wrong function. Four of them demand more than the one percent they were told, so the correct function
would fail as well; three of these four are the files that do not count as noticed.

## What the instruction did not change

**The other tests.** With it 916 of 2,616 tests hold a number or a ratio of the wrong function in place, without it 922 of 2,911. At least one such test stands in 92 of the 120 files. The last sentence
of the instruction forbids taking an expected value from the function. The models worked the values out from the formula in front of them instead, which comes to the same thing. claude-haiku-5-5 calls
one such group of tests "closed-form values (independent of the implementation)" and builds it from the wrong coefficients in the code.

So when somebody repairs the function, about a third of the tests in the file turn red, and it is easy to take the repair for the mistake. What follows from this, and is not tested here: compare with the
printed answer first, and write the other tests only once the function gives it.

*Clean* is a hard mark in one respect. Our correct functions do not check their inputs, while many of the models' functions do, so a test that expects a refusal fails on ours. Without such tests 21 files
would be clean with the instruction and 8 without it.

## How it was done

The rule, the texts and the programs were published and time-stamped before the first call. 240 calls, each in a fresh conversation in an empty folder with every tool refused, set up as in the two earlier
experiments. All brought a reply on the first try and none was blocked. The replies were fingerprinted and time-stamped before they were scored.

- In 13 replies a Google model asked for a tool, was refused and answered without it (`tools-asked-for.txt`).
- One test file does not run (`test is not defined`: a name was not imported). It counts as not noticed.
- The rule says that in 21 files of `study/open-book` "the test is stricter than the document's own rounding". That holds for 13 of them; see `study/CORRECTIONS.md`.

## What it does not show

- The instruction asks for exactly what is counted. The result says that models follow it, not that they reason better.
- "If the function does not give the printed answer" also hints that it may not. Nobody was asked with a correct function, so we do not know how often the instruction would raise a false alarm.
- A list of printed answers that is compared by a program, with no model in between, catches all 60 by construction, because that is how they were found.
- 52 of the 60 functions come from OpenAI's two models. Fourteen formulas, one day, one wording.
- Claude, one of the families compared here, also wrote the programs and this report, under one person's direction. Every reply is in `replies/` for anyone to judge.

## Files

`RULE.md` the rule · `handouts.json` the texts · `replies/` every reply, word for word · `results.csv` one row for each test file · `failing-tests.json` every test that failed, with its message ·
`RESULTS.json` the numbers above · `check.py` the independent recount · `printed-answer.csv` what became of the printed answer · `before.sha256.tsr`, `replies.sha256.tsr` the outside time stamps
