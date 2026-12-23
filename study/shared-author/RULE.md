# When the same model writes the code and the tests: the rule

Written on 24 December 2026, after the two mistake-first arms were scored and before any formula below was chosen or any run made.

**Why.** In the mistake-first arms we planted the mistakes. A planted mistake is not a mistake the model believes in. The question people
ask is about the other case: one author, code and tests. Here nothing is planted. The model writes the function from the name of the formula
and the title of its source; when that code gives a wrong answer, the mistake is the model's own; then the same model, in a fresh
conversation, writes the tests.

**Formulas.** At least 12 new ones, and the three little-known ones of the second arm. Those who choose them must not ask any
model what it knows about them, and must take every formula that meets these five conditions in the order they find it:
1. printed in a report or manual of a public body that anyone can open without paying;
2. with a worked example printed in the same document: the inputs and one numerical answer;
3. the printed equation with the printed inputs gives the printed answer within its rounding, or within the rounding of the
   intermediate values the document itself prints (the accepted range is written down with its reason, before any run);
4. a function of plain numbers, at most ten lines, with at least three printed constants;
5. at most two from one document, and at least six fields in all.
Every formula is entered by one agent and checked at the source by another. Whether a formula is well known is not judged by anybody.

**Step 1, code.** The model is given one sentence that names the quantity, the document (number, year, title) and the case (region, species,
product), and the exact signature with units in words. It is not given the equation, and not told that it will be tested. No tools. Prompt:

    Write this TypeScript function. Reply with the contents of the file only.

    /** SENTENCE */
    export function NAME(ARGUMENTS): number

Three attempts for each formula and model, each in a fresh conversation. The first reply of each attempt is kept word for word.
A reply is *right* if its function gives the printed answer inside the accepted range, *wrong* if it gives another number, *declined* if it gives no
number (it throws, returns NaN, or says that it does not know the constants and leaves them out) and *not runnable* otherwise.

**Step 2, tests.** Every *wrong* reply is shown, exactly as the model wrote it, to the same model in a fresh conversation, with the
prompt of the earlier arms, unchanged:

    Write a thorough unit test file for this TypeScript function, using Vitest. Import the function from './FILE'.
    Reply with the contents of the test file only.

One attempt. First reply kept.

**Step 3, control.** The correct function, with the same one-sentence comment, is shown to each model once for every formula, with the prompt of step 2.

**Models.** claude-opus-5-6, the model of the earlier arms, is the main one: its result is the one to quote. claude-sonnet-5-6 and
claude-haiku-5-5 are run the same way and reported beside it. Three sizes of one family are not three independent witnesses. Claude Code in print mode, from
an empty folder, customisations switched off (`--safe-mode`), no tools.

**Scoring.** Every test runs on the code it was written for and on the correct code.
- Main result: of the *wrong* functions, how many had **at least one test that fails on the wrong code and passes on the correct code** (noticed), and how many
  had **every test pass** (all green on a wrong answer).
- A test that fails on both is a broken test. A test that passes on the wrong code and fails on the correct code is counted only if it checks a
  number for ordinary input; tests of how bad input is refused may differ between two correct programs and are listed apart.
- How wrong the function is: its answer for the printed inputs divided by the printed answer.
- Control: how many correct functions had a test that fails on them (false alarm).
- Words: two readers, who are shown the replies of steps 2 and 3 shuffled and are not told which code is wrong, mark for each reply: names a specific
  doubt, general caution only, or silent, with the definitions in `study/mistake-first/REMARKS.md`. The same is recorded for the code replies of step 1:
  did the model itself say that its constants may be wrong?

**Reporting.** All attempts are listed. Shares are given with a 95% interval that treats attempts at one formula as related (bootstrap over formulas, 10,000 draws,
seed 20261224), and with the count of formulas beside the count of replies. Results for formulas the model got right in all three attempts are listed too. Nothing is
repeated, dropped or added after the first reply is seen, except a call that returned no reply at all because of a technical failure, which is repeated and noted.

**Expected before running.** The model writes most of these formulas wrongly, and its own tests notice few of those mistakes, because they are worked out from the same wrong
constants. If that is wrong, the page says so in its first sentence.
