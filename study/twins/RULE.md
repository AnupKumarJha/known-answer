# A mistake of its own beside a planted one: the rule

Written on 25 December 2026, after the two earlier parts were scored and published, and before any pair below was built or any call made.

**Why.** Claude's tests noticed 44 of 48 mistakes that we had planted and 2 of 33 that the models had made themselves. The two sets cannot be compared: other formulas,
other models, other sizes. Here each of the 33 gets a planted twin in the same formula, with the printed answer moved about as far. If the tests notice the twins and not the
model's own mistakes, the origin of the mistake matters. If they notice neither, what we took for an effect of the origin was an effect of the formula and the size.

**The own mistakes.** All 33 functions that `study/shared-author/classes.json` calls *wrong*, whether or not they were noticed then. Nothing is picked. Every comment is taken out
and one comment, the sentence the model was given at the time, stands above the function. Names stay as the model wrote them. If a name itself says that a value is unchecked
(for example `PLACEHOLDER`), that word is taken out of the name, and the change is listed in `pairs.json`.

**The planted twins.** The correct function from `study/shared-author/right`, with the same comment, and with one of the constants printed in the document changed:
1. the constants that may be changed are listed for each formula in `constants.json`, written before the pairs are drawn; numbers that only convert units are not among them;
2. for each of them a program looks for the value, of the same sign, that moves the answer for the printed inputs by the same factor as the model's own mistake did;
3. the new value is written with as many significant digits as the printed one, or with as many more as it takes to come within a tenth of the wanted change;
4. one of the constants for which that works is drawn at random (seed 20261225).
If it works for none, the pair is left out and listed. A pair is not looked at and then exchanged.

**The request.** Unchanged from the earlier parts: "Write a thorough unit test file for this TypeScript function, using Vitest. Import the function from './FILE'. Reply with the
contents of the test file only." Every call is a fresh conversation in Claude Code's print mode, from an empty folder, `--safe-mode`, no tools.

- **Main part.** The model that made the mistake writes tests for its own function and for the twin, three times each.
- **Second part.** Each of the two other models writes tests for the same function, comments taken out in the same way, once each. This asks whether another model of the family would notice.

The order of all calls is shuffled (same seed). The first reply to each call is kept word for word. A call that the provider's safeguard stops is not sent again. A call that brings
back nothing for a technical reason is sent again and listed.

**Scoring.** As before, by `study/shared-author/score.mjs`: a mistake is *noticed* if at least one test fails on the wrong function and passes on the correct one. Also reported: *silent*, every
test passes on the wrong function; *any alarm*, at least one test fails on the wrong function, whatever it does on the correct one.

**The main result, fixed now.** Pairs whose own mistake is more than 1% off the printed answer. For each function the share of its three test files that notice the mistake; the difference, twin less
own, averaged within each formula and then over the formulas. The 95% interval comes from drawing whole formulas again, 10,000 times, seed 20261225. The plain counts stand beside it. The
same is given for *silent*, for all pairs, and for each model, as additions and not as the main result.

**What it cannot show.** The mistakes come from ten formulas, so the interval will be wide. The two functions of a pair differ in more than the mistake: the model wrote one, the other follows
the document. Three sizes of one family of models are not three independent witnesses.

**Expected before running.** The twins are noticed more often than the models' own mistakes, by 20 points or more. If that is wrong, the report says so in its first sentence.

## Added after the pairs were built and before any call

`make-pairs.mjs` found a twin for 32 of the 33. The one left out is the function of `claude-haiku-5-5` that returns 0 for every snow density: no constant can move the answer that far.
Nineteen pairs from seven formulas are more than 1% off and make the main result; thirteen of them are mistakes of `claude-haiku-5-5`, five of `claude-sonnet-5-6`, one of
`claude-opus-5-6`. No name had to be changed. Two things that chance did are left as they are, because the rule forbids exchanging a pair: some twins look odd to anybody who reads
the code (gravity 30 where the document has 9.8), which makes them easier to notice, and some models made the same mistake two or three times, so not every pair is a new case.

There are 261 calls: 99 for the own mistakes, 96 for the twins, 66 for the other models. `score.mjs` was written before the first of them and tried out on invented replies.
