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
