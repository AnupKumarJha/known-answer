# Changelog

## Since 0.1.0

- One more part of the study has results: what a model does with a red test. 80 wrong functions went back to their authors with the printed answer; 21 came back right and 25 right for that one number only.
  `skill/known-answer/SKILL.md` now says how to repair: from the source, never from the printed answer, with a second printed answer kept back. That advice has not been measured.
- Three more parts of the study have results: models of two other makers, the printed page beside the code, and an instruction to leave a failing test alone. The Study page, the README and
  `docs/VALIDATION.md` lead with them. "The tests notice only what the model already knows" was too strong and is withdrawn; see `study/CORRECTIONS.md`.
- `skill/known-answer/SKILL.md` tells an assistant to compare with the printed answer before it writes other tests, and never to switch that check off. In the study such an instruction took the test
  files that notice from 48 to 117 of 120. The wording tested is in `study/keep-red/handouts.json`; the file as a whole has not been measured.
- The fourth part of the study has results: each of the models' own mistakes beside a planted one in the same formula. The difference is 9 points where we had expected 20 or more, so
  the first sentence of the Study page, the README and `docs/VALIDATION.md` now say that most of the earlier gap has other causes.
- The third part of the study has results: three models wrote 17 published formulas from memory, and then the tests for their own code. The Study
  page leads with it. `study/CORRECTIONS.md` lists what the sealed files get wrong about tools.
- The Study page opens with both numbers, planted and self-made mistakes, and says why they do not compare like with like. It now credits six earlier studies.
- Three sentences claimed slightly too much: when the study's rule was time-stamped, when its replies were, and that every reply is kept. See `study/CORRECTIONS.md`.
- The Cases page runs the lists of nine other tools.
- `scripts/add-case.mjs` takes an address with `--site`, prefers a list offered in the shared format, and refuses one that needs a package a
  browser cannot fetch or that names a folder on the computer it was built on.

## 0.1.0, 25 December 2026

First release.

- Command line: `init`, `run`, `lint`, `plant`, `next`, `say` and `page`, for JavaScript, TypeScript and Python, and `run` and `lint` for any
  command that prints a number.
- The same functions as a library, and the Python half as one file without dependencies.
- The site: five exercises, a Proof page that works through 84 published values in the reader's browser, a page that runs other tools' lists, and
  the study with every reply.
- The study so far: two sets of 24 runs in which the mistake was there before the tests, with their rules, and the plan for nine whole projects.
