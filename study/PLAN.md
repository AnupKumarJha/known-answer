# Do an AI's own tests notice its mistakes?

Fixed on 24 December 2026, before any of the nine projects was measured.

## Question
In nine tools written by one AI in one week, how many small planted mistakes do the AI's own unit tests notice, how many do comparisons with published
values notice, and how many are noticed only by the published values?

## What is compared
**Unit tests:** every `tests/**/*.test.ts` except `proof.test.ts` and any file that imports from `src/proof`. **Known answers:** every check exported by
`src/proof/checks.ts`. Both are taken as they stand at the project's released commit, which is recorded.

## What this cannot show
The mistakes are planted after both lists were written, so the study measures how well each list notices a *change*. It does not measure whether the AI's tests share a
misunderstanding with its code. The mistake-first runs in this folder look at that, on a small scale. Also: the builders were told to write unit tests from worked
examples in the source material, so the two lists are not independent; every project was reviewed by other AI agents, one of which was told to break the code
and see whether a test noticed; and all nine were built from one template under one set of instructions. Nine related projects are not a sample of software.

## Mistakes and sampling
The kinds in `src/core/mistakes.ts` at the commit of this file. Places are every place in `src/core/**/*.ts`; places whose operands turn out to be text are
removed first. From each project 400 places are drawn, 200 among numbers and 200 among all others (if one group is short the other makes up the difference; if there are
fewer than 400 in all, every place is used), and at each place one mistake, chosen evenly among those possible there. Seed 20261224, started afresh for each project, places in
order of file name and position. One mistake per place, because mistakes at one place are alike. If the unbroken lists take so long that 400 mistakes would need more than two
hours, the project gets 200.

## What counts
A list *notices* a mistake if at least one item that passed on the unbroken code fails, throws, or does not end within ten seconds plus twenty times its usual time. A
known answer already marked as differing from its source cannot notice anything. A mistake on a line that a list never runs counts as not noticed. Mistakes that can never
change an answer stay in, since they weigh on both lists alike; 20 mistakes noticed by neither list are drawn from each project and read, and what was found is
reported beside the results without changing them.

## Left out
Tests that fail or give changing results on the unbroken code; tests that start another program, a browser or a server; each is counted and listed. A project is left out
only if its own test command fails on the unbroken code, and is then named with the reason.

## Check on the runner
For 20 of the sampled mistakes in each project the real test command is run in a copy. If it disagrees on more than one, the cause is found, the runner corrected, **all** projects run
again, and the change described in `DEVIATIONS.md`.

## Numbers reported
For each project: places, mistakes planted, noticed by the unit tests, by the known answers, by both, by neither, *only* by the known answers, *only* by the unit tests; each share with a 95%
Wilson interval, and the difference between the lists with Newcombe's paired interval (method 10). Over the projects: the mean of the nine differences (unit tests minus
known answers) with a 95% t interval on 8 degrees of freedom, and the exact sign-flip test over all 512 patterns. Projects weigh the same whatever their size. The same table for numbers and for
everything else. One further reading: the unit tests without those that contain a published value from the same project's list (a number with four or more significant digits
equal to an expected value).

## What would count as what
Let the interval for the mean difference run from L to H, in percentage points. L above 0: "The AI's own tests noticed more." H below 0: "The known answers noticed more." Neither: "Nine projects cannot
tell the two apart." If the whole interval lies between -10 and 10, add: "Any difference is smaller than ten points." And in every case, first and in this form: "Of N planted mistakes the AI's own
tests missed M. The published values caught K of those M." Whatever comes out is published.

## Changes
Any departure from this plan is written in `DEVIATIONS.md` with the reason and the time, and shown on the page.
