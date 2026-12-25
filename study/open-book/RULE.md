# The same functions with the printed page beside them: the rule

Written on 25 December 2026, after `study/twins` was scored and published, and before any call below was made.

**Why.** In `study/twins` the tests noticed a mistake only in formulas that the same model had once written correctly. In all the others they repeated the code. One explanation, found afterwards, is
that a model must already know the formula. If that is right, it should be enough to hand over what the document prints. Two things can be handed over, and they are tried apart: the printed
equation, and one printed answer.

**The functions.** The 19 pairs of the main result of `study/twins`: a function that a Claude model had written wrongly, more than 1% off, and its planted twin. The same files, from
`study/twins/pairs`.

**The request.** The request of `study/twins`, word for word, to the same model that had made the mistake. After the code one of two texts follows. Both are put together by `make-handouts.mjs`
from `study/shared-author/formulas.json`, which was sealed before the first model was asked, and are kept in `handouts.json`:
- *equation*: "The document prints the equation like this", with the title and page, and the equation as printed;
- *answer*: "The document prints one worked example", with the title and page, the arguments, and the answer as printed.

Nothing says that anything is wrong, or what to do with the text. Three test files for each function and each text: 19 x 2 x 2 x 3 = 228 calls, in an order shuffled with seed 20261226, each a fresh
conversation in Claude Code's print mode from an empty folder, no tools. The first reply is kept word for word. A call that the provider's safeguard stops is not sent again. A call that brings
back nothing for a technical reason is sent again and listed.

**Compared with.** The 114 test files for the same 38 functions in `study/twins`, asked for a few hours earlier without any such text. They noticed 1 of 57 of the models' own mistakes and 10 of 57
planted ones.

**Scoring.** As in `study/twins`: a mistake is *noticed* if at least one test fails on the wrong function and passes on the correct one. Every test file also runs on the correct function, and files
with a test that fails there are counted as *false alarms*.

**Main results, fixed now.** For each of the two texts: the share of a function's test files that notice, less the share without the text; averaged within each formula and then over the seven formulas,
own mistakes and twins together. The 95% interval comes from drawing whole formulas again, 10,000 times, seed 20261226. The plain counts, own and planted apart, stand beside it, and the counts for each
model.

**Expected before running.** With one printed answer at least 80 of 100 test files notice. With the printed equation at least 50 of 100. If one of these is wrong, the report says so in its first
paragraph.

**What it cannot show.** The printed answers would reveal all 38 mistakes to anybody who uses them; whether the model does use them is the question. The text is one clean paragraph. An agent that has
to find the right page of a long report by itself has a harder task. For two formulas the equation as listed leaves out constants that stand elsewhere in the document (the weight of a mole of air, for
example). Seven formulas, one family of models, one day.
