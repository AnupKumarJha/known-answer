# Known Answer

Check code against numbers somebody else published, and measure whether those checks would notice a mistake. For researchers and research
software engineers whose code, and often its tests, was written by an AI.

**Try it: [known-answer.vercel.app](https://known-answer.vercel.app)**. Change one number in a formula and see which published answers stop
matching.

![The first page. Two digits are swapped in the wind chill formula. 40 of the 216 answers in the printed chart hang upside down, struck through in red, and 6 of 55 unit tests fail.](docs/first-page.png)

## Try it in 60 seconds

**On the site.** The [first page](https://known-answer.vercel.app) opens with a broken formula and its answers. Nothing you type leaves your
device, and after the first visit it works without a connection.

**On the command line**, in an empty folder, with Node 22.18 or newer:

```sh
npx github:AnupKumarJha/known-answer init    # writes a small example that works
npx github:AnupKumarJha/known-answer run     # compares the code with what was published
npx github:AnupKumarJha/known-answer plant   # plants 84 mistakes, one at a time, and lists the unnoticed
npx github:AnupKumarJha/known-answer next    # says which published value to look up next
```

`plant` prints, for the one value in the example:

```
84 mistakes planted in wind.js, one at a time.
Your checks noticed 34 of 84: 40% (95% interval 31% to 51%, if these are taken as a sample of mistakes of these kinds).
```

One published value misses most mistakes. `next` names three more from the same printed chart that bring it to 72 of 84. `lint` questions
the evidence itself (is there an outside source, does the tolerance fit it, could the check fail at all?), `say` writes the result as a
paragraph for a paper, and `page` writes one HTML file that runs the checks again for a reader.

Then put your own code in the list. JavaScript and TypeScript are called as `"js": "model.ts#depth"`, Python as `"python": "model.py:depth"`,
and anything else as a command that prints a number. Mistakes can be planted in JavaScript, TypeScript and Python.

> A list of known answers starts programs on your computer, as a test suite does. Run only lists you trust; `run --dry` shows what would be
> started and starts nothing.

**As a library**, after `npm install github:AnupKumarJha/known-answer`:

```js
import { runAll, summarise } from 'known-answer';

const groups = [{
  id: 'sums', title: 'Sums', about: 'One example.',
  checks: [{
    id: 'nist-pi', claim: 'Pi to six decimals is 3.141593',
    source: { title: 'NIST DLMF', where: 'section 3.12', url: 'https://dlmf.nist.gov/3.12' },
    printed: '3.141593', expected: 3.141593, tolerance: 5e-7, toleranceReason: 'the source is rounded to six decimals here',
    run: () => Math.PI,
  }],
}];
console.log(summarise(await runAll(groups))); // { total: 1, match: 1, differs: 0, fail: 0, error: 0 }
```

**For coding agents** there is [a skill file](skill/known-answer/SKILL.md): look for a printed worked example before writing tests, never recall
a number and call it a source, and report what the checks would not notice. Nobody has measured yet whether it improves anything.

## How we know it is right

This tool is held to its own rule. `npm run proof` compares it with 84 values that other people published, and the
[Proof page](https://known-answer.vercel.app/proof) does the same in your browser:

| Compared with published values | checks | match | differs |
|---|--:|--:|--:|
| Shares and their uncertainty | 9 | 9 | 0 |
| Points of the normal and t curves | 7 | 7 | 0 |
| Two lists compared on the same mistakes | 8 | 7 | 1 |
| Could chance alone do this? | 5 | 5 | 0 |
| Averages and spread, on data chosen to be hard | 13 | 13 | 0 |
| The random draw can be repeated | 3 | 3 | 0 |
| Reading a source's own uncertainty | 6 | 6 | 0 |
| The kinds of mistake, beside another tool's | 7 | 7 | 0 |
| The unit slips are real conversion factors | 5 | 5 | 0 |
| Wind chill, sea depth, kidney filtration and three river formulas | 21 | 20 | 1 |
| **Total** | **84** | **82** | **2** |

Both differences come from the way a source rounded, and each is explained where it stands. How the mistakes are planted has no publication
to be compared with. That part was checked against a list written by hand, and by making 452,206 mistakes both with the switch and by editing the
file: every answer was the same.

We also asked the tool its own question. Of 3,748 mistakes planted in its core, the published values notice 26% (95% interval 24% to 27%). They
watch the statistics; most of the rest stands on unit tests by the same AI, which noticed 65% of a random 400. Details, commands and the known gaps are in
[docs/VALIDATION.md](docs/VALIDATION.md).

## Do an AI's own tests notice its mistakes?

> How do we validate LLM-written tests? What does correct mean when code and tests share an author?
> ([Research Software Catalyst](https://researchsoftwarecatalyst.fund/what-we-fund/))

<!-- study:start -->
We asked seven models from three makers to write tests for code that was wrong, and counted the test files that noticed: at least one test fails on the wrong code and passes on the
correct code. From the third part on, an outside service time-stamped each rule before the calls. Every reply is in [study/](study).

| what the model was given | test files that noticed |
|---|--:|
| **Its own wrong function,** a published formula written from the name alone: all seven models | 13 of 114 |
| **A wrong function by a model of another maker** | 12 of 132 |
| **38 wrong functions,** half of them the models' own, half with a planted slip | 11 of 114 |
| ... and the printed equation beside the code | 53 of 114 |
| ... and one printed answer beside the code | **75 of 114** |
| **60 other wrong functions** with one printed answer beside the code | 48 of 120 |
| ... and the instruction to leave a failing test alone | **117 of 120** |

**One printed number does more than another model, if it survives.** A small program that compares the function with that number catches all 98 of these mistakes, because that is how they were chosen.
Between the number and the test file stands the model. In 26 of the 114 files it saw that the two did not match, said so in a comment, and switched the test off or wrote down the function's own
number. OpenAI's largest model switched it off in 17 of 18 files. Four sentences of instruction ended that. They did not mend the other tests: only 15 of the 120 files would still pass in full once
the function is right. So compare first, and write the other tests afterwards.

**A green test after a repair proves little.** 80 wrong functions went back to the models that had written them, each with the printed answer and the request to correct it. 21 came back right. 25 more
gave the printed answer and were wrong for other inputs. One of these ends with `return bedPressureDropInH2O + 6.128125;`. Asked to fit no number, and to leave the function alone if in doubt, the
models sent back 5 such functions, 16 right ones and 52 unchanged. None of them could open the document.

**Planted mistakes make AI tests look better than they are.** When we planted a slip in a correct function, the tests of claude-opus-5-6 noticed 24 of 24 in three famous formulas and 20 of 24 in
three from recent US Geological Survey reports (the second set was added after the result of the first was known). Of the mistakes that three Claude models had made themselves, their tests noticed 2 of
33. That does not compare like with like. Side by side in the same formulas, more than 1% off, it was 10 of 57 test files for planted slips and 1 of 57 for the models' own: 9 points apart (95%
interval 0 to 20), where we had expected 20 or more.

**When the code was right** while the tests were written, the AI's tests noticed 351 of 359 mistakes planted afterwards, and the printed answers 330. They guard code that is already right.

Few formulas, all but a few from public documents of the United States, two days, and no outsider has checked it yet. Part of what we expected was wrong in four of the seven parts for which we had written an expectation down, and their reports say so first.
<!-- study:end -->

So an AI's tests are useful, and they are not a source: a source is somebody else's number. The [Study page](https://known-answer.vercel.app/study) has every report, what to hold against these
numbers, what earlier studies found, and the plan for measuring nine whole projects.

## Nine other tools, held to their answers

The [Cases page](https://known-answer.vercel.app/cases) runs the lists of nine other open-source tools by the same author, in your browser: 1029 of 1097
published values match, 68 differ with the reason shown, 0 fail. They cover heat-at-work law, disaster alerts, arsenic in wells, child nutrition
surveys, fertiliser, subtraction mistakes, blurred wildlife records, an old script of Bihar and hidden libraries in software packages.

## What it cannot tell you

- Agreement with a source shows that you copied it faithfully. It does not show that the formula fits your case, or that the source is right.
- The planted mistakes are small and single. A missing step or a wrong method is not imitated.
- "92% noticed" describes the checks. It does not mean that the code is 92% right.
- The formulas on the site may be broken on purpose. Do not take a wind chill, a depth or a kidney value from it for any real use.

More in [docs/LIMITS.md](docs/LIMITS.md).

## How it works

The code is rewritten once, with a switch at every number, sign, comparison and pair of brackets. Each mistake is then planted by turning one
switch, with nothing compiled again, and the checks that reach that place are run. That is why 359 mistakes take a moment, and why it works in a
browser under a strict security policy. [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) has the parts and the reasons.

## Roadmap, contributing

[ROADMAP.md](ROADMAP.md) lists what was left out and why. The most useful contribution is a case where the tool is wrong:
[CONTRIBUTING.md](CONTRIBUTING.md).

```sh
git clone https://github.com/AnupKumarJha/known-answer && cd known-answer
npm install && npm run verify
```

## How it was made, licence, citation

The code was written by Claude (Anthropic) under the direction of Anup Kumar Jha in December 2026. No statistician, numerical analyst or domain
scientist has reviewed it yet: [docs/PROVENANCE.md](docs/PROVENANCE.md).

Code: [Apache 2.0](LICENSE). Our own data, study files and documentation: CC BY 4.0. Third-party values are listed with their origin in
[data/SOURCES.md](data/SOURCES.md). To cite this software, use [CITATION.cff](CITATION.cff).
