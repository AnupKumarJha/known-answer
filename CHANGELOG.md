# Changelog

## Since 0.1.0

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
