# Architecture

Two questions about a list of published values: does the code agree with them, and would they notice if it were wrong?

```
known-answers.json  or  src/proof/checks.ts        the list
        |
   src/cli/files, git, bundle, python, command     finds, reads and starts things (Node only)
        |
   src/core    check  lint  instrument  switch  measure  next  say        no files, no network, no clock
        |
   text, JSON, one HTML file, or the site
```

## Parts

| file | what it does |
|---|---|
| `core/check.ts` | runs one check and says match, differs, fail or error; refuses an expected value that is not the printed one |
| `core/list.ts` | reads `known-answers.json`; every refusal names the check and the repair |
| `core/width.ts` | how much a printed number's own rounding can hide |
| `core/lint.ts`, `lint-examples.ts` | fifteen questions about the evidence, each with an example that fires and one that does not |
| `core/mistakes.ts` | the kinds of mistake, in a fixed order |
| `core/instrument.ts` | rewrites the source so that every place goes through a switch. The only file that needs a parser |
| `core/switch.ts` | the switch: one mistake on, all others off; counts loops; records which places a check reaches |
| `core/measure.ts` | baseline, planting one mistake, adding up |
| `core/next.ts` | which cell of a printed table would notice most of what is still unnoticed |
| `core/say.ts` | the report, the paragraph and the Markdown |
| `core/numbers.ts`, `random.ts` | statistics and the draw, without dependencies |
| `cli/` | the seven commands. `worker.ts` is the thread that runs broken code; `page.ts` writes one HTML file |
| `python/known_answer.py` | the same planting for Python, one file, standard library only |
| `proof/checks.ts` | this project's own 84 values |
| `web/` | the site, which calls the same core |
| `scripts/study/` | the runner of `study/PLAN.md` |

`src/core` never touches a file, the network or the clock. What git knows is handed to the linter as data.

## Decisions

**One build with a switch inside, instead of one build for every mistake.** `0.6215 * tempF` becomes `$ka.b(12,"*",$ka.n(11,0.6215),tempF)`. Planting a mistake is setting
a number, so 359 mistakes take well under a second. The build holds the places and not the mistakes, which is why the site can accept any number a visitor
types, under a security policy that forbids `eval`. Whether a switch does exactly what an edit would do is tested on 2,000 random programs
([VALIDATION.md](VALIDATION.md), part 3).

**The program is loaded afresh for every mistake.** The bundle is a function that returns the program. Constants computed while a file loads are then mistaken too, and an answer
kept from an earlier check cannot hide a mistake.

**Only checks that reach the place are run.** Which places each check reaches is recorded once, on the code as it is. A place that no check reaches is reported as never
run, without running anything.

**A reason covers one answer.** A check may differ from its source for a stated reason. The list then also gives the answer of the code, and the check fails when the code
moves away from it. Otherwise a sentence typed once would excuse everything that comes later.

**Two answers must be the same before anything is planted.** The list runs twice on the unbroken code. If a check fails, or an answer changes from run to run, the tool stops and names
the check, because a failing check would seem to notice everything.

**Broken code runs somewhere that may die.** A planted mistake can loop for ever or fill the memory. Three defences: a counter at the top of every loop; a time limit; and a separate
place to run. In JavaScript that is a worker thread with 512 MB. It announces each mistake before planting it, so if it dies the other side knows which one did it, counts it as
noticed and starts a new thread at the next. In Python it is a child process that works the same way. The command line itself never runs the code under test in its own thread.

**Python has its own planter.** A formula in Python should not be judged through a translation. `python/known_answer.py` rewrites the syntax tree with Python's own `ast`. The list, the
linter, `next` and the paragraph stay in one place, in TypeScript, and speak to it in JSON. Tests hold the two to the same mistakes in the same order.

**Other languages are commands.** `run` starts a program from an argument list, never through a shell, and reads one number from its output. Nothing can be planted
in them, and the tool says so.

**One rule in place of three.** `stopped-clock` replaces three rules in the first plan (a program that always gives zero, one that always gives the mean, many copies of one value)
with one that contains them: it looks for the single constant that would pass the most checks.

**A refusal is not a crash.** `"expected": "refuses"` means that the code itself declines. A missing program, a misspelt function or a wrong `pick` is an error in the list; otherwise a
typing mistake would pass as code that rightly declines.

**The share is never adjusted.** Some mistakes can never change an answer, and no program can tell which in general. They stay counted as unnoticed. `plant --inspect` writes a sample for a
person to read, and what was found is reported beside the share.

**A list is a program.** So `run --dry` shows what would be started. The page that `page` writes holds its own code, asks no other host for anything, and says in its policy which script may run.

**`study/` is sealed.** Its files are evidence. `study/MANIFEST.sha256` holds a fingerprint of each and a test compares them.

## Dependencies

[@babel/parser](https://github.com/babel/babel) and [esbuild](https://github.com/evanw/esbuild), both for the command line, both MIT. The Proof page loads the parser as well; no other page
does, and `scripts/size.mjs` fails if one ever should. The core apart from `instrument.ts` has none.
