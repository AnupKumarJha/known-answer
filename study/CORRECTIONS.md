# Corrections

The rules, replies and scores in this folder are evidence and are not edited. What turned out to be wrong in them is listed here.

1. **"No tools".** `demo-tests/README.md`, `shared-author/RULE.md` and the first lines of `shared-author/run.mjs` and `run-2.mjs` say that the models had no tools. The
   command that was used, `claude -p --safe-mode --tools ""`, still offered them a browser tool on the computer where the runs were made. We found this on 25 December 2026.
   - The three demo replies: no request for it.
   - The 48 conversations of the two mistake-first sets: one request (`wisconsin-peak-flow`, case 4), refused.
   - The third part, while the functions were written: 35 of 147 replies tried it; see `shared-author/REPORT.md`. It was switched off (`--no-chrome`) before the tests were
     written.
2. **"No tools or documents".** `shared-author/REPORT.md` names this among the limits of the third part. Its section "Everything odd" says what is true: a browser tool was on
   offer while the functions were written, almost always refused, and in three replies we cannot rule out that a page was opened.
3. **"Before any formula was chosen".** `shared-author/REPORT.md` says that the rule was fixed and time-stamped by an outside authority before any formula was chosen. That
   holds for the 14 new formulas. The other three had been chosen earlier, for the second mistake-first set, and the rule itself names them as carried over.
4. **"The tests notice only what the model already knows."** `twins/REPORT.md` says this in bold in its opening. It is too strong, in both directions.
   - *Not only.* In the second mistake-first set `claude-opus-5-6` could not write any of the three formulas: nine attempts, all declined. Its tests still noticed 20 of the 24
     slips planted in them, because the form or the size of the result looked wrong.
   - *Not always.* In `other-makers`, which was run later, two models that could write a formula noticed 0 of 25 mistakes in it; over all seven models it was 35 of 81.
   - What the experiment supports is narrower: in formulas that a model had never written correctly, its tests noticed none of these mistakes. Splitting the pairs by model gives
     almost the same table, because 12 of the 13 pairs in that row are by `claude-haiku-5-5`; and all 11 files that noticed a mistake of more than 1% belong to two formulas
     from one section of one document.
5. **"In the other 21 the test is stricter than the document's own rounding".** `keep-red/RULE.md` says this about 21 test files of `open-book`. It holds for 13 of them. In the
   other 8 the printed answer had been switched off or replaced, as in the 18 silent files, and some unrelated test failed; see `open-book/REPORT.md`.
