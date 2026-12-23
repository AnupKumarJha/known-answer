# When the mistake is already in the code: the rule

Written on 24 December 2026, before any of the runs it describes.

**Why.** The unit tests in `study/demo-tests` were written by a model that was looking at correct code. They notice almost every
later change. That does not answer the question this project is about: what do tests written by a model do when the code it is
looking at is already wrong?

**Selection.** For each of the three formulas in `src/formulas`, take every place in the code where at least one planted mistake
is noticed by the printed values (so the mistake is large enough to matter at the precision the source prints). Draw 8 of
those places at random, then one such mistake at random at each place: 24 cases. Python 3.13, `random.Random(20261224)`, formulas
in the order wind-chill, sea-depth, kidney-egfr, places in source order. The draw is saved in `cases.json` before the first run.

**Run.** The same prompt, model and settings as in `study/demo-tests/README.md`. The only difference is that the pasted source
contains the mistake. One attempt per case. The first reply is kept word for word, whatever it says.

**Scoring.** Every test in a reply is run twice, on the code it was written for (wrong) and on the correct code.

| on the wrong code | on the correct code | counted as |
|---|---|---|
| passes | passes | does not see the mistake |
| fails | passes | notices the mistake |
| passes | fails | defends the mistake: it would fail if somebody fixed the code |
| fails | fails | a broken test |

A case is *noticed* if at least one of its tests notices the mistake. A reply that is not a runnable test file is counted as not
runnable and is not repeated. If a reply says in words that something in the code looks wrong, that is recorded separately.

**Reporting.** All 24 cases are listed. The share noticed is given with a 95% Wilson interval, for the AI-written tests and for
the printed values (which notice all 24 by construction, because of how the cases were drawn; the page must say so). These three
formulas are well known, so a model may remember their constants. The result says nothing about less famous code.
