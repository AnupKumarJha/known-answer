# How this was made

**Who.** The code, the tests, the design of the studies, the site and these documents were written by Claude (Anthropic), working as several
agents, under the direction of Anup Kumar Jha, in December 2026. Anup maintains the project and is responsible for it.

**What was checked by machine.** `npm run verify` repeats all of this on your computer. [VALIDATION.md](VALIDATION.md) has more, such as the comparison
with SciPy.

- 84 values that other people published, compared with the code that ships: 82 match and 2 differ, each with its reason (`npm run proof`).
- A list of 38 mistakes for one small program, written out before the engine had seen it, equals what the engine finds.
- The answers on the site equal the library's, for every mistake that can be planted in the first formula.
- The 48 scored replies of the study give the same counts in the browser as they gave with Vitest itself.
- The study's files have the fingerprints recorded for them.

**What was not checked.** No statistician, numerical analyst or domain scientist has reviewed the work. Nobody outside the project has used it that we
know of. No person has yet read the 48 replies one by one. If you can do any of this, please open an issue, above all if you find something wrong.

**One family of models on both sides.** The AI-written tests that the site examines, the experiment around them and this tool were all made with models
of the same family. A blind spot that they share would not show. The outside evidence is the published values, which no model wrote.

**The order of events in the study.** Each mistake-first rule was committed before its runs, and the order of the commits has been left alone. The three
test files of exercises 1 to 3 were generated before any mistake in those formulas had been computed, but were committed a few minutes after, so the
history alone cannot prove that order. Commits come from the author's own computer, and the repository became public later. The rule of the third
part therefore has an outside time stamp: `study/TIMESTAMPS.md` says how to check it.

**Texts.** English only. The site makes no use of a language model and sends nothing anywhere.
