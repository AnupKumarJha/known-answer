# When the same model writes the code and the tests: what happened

claude-opus-5-6 wrote 31 of 48 functions correctly, so our expectation that it would write most of them wrongly was wrong; of the 5 functions it did get wrong, its own tests noticed 1
and passed without exception on the other 4.

**Read this beside it.** Those 5 wrong functions come from only 3 formulas, and the 4 that went unnoticed are nearly right: each is less than 0.2% off. The one large mistake, 29 times
too small, is the one its tests noticed. So this run cannot say how often this model's tests miss a large mistake of its own: the interval for its tests runs from 0 to 100%. In the
other 12 replies it gave no number and said that the constants were missing. The second half of our expectation, that a model's own tests notice few of its mistakes, held in the counts:
1 of 5 here, 0 of 9 for claude-sonnet-5-6 and 1 of 19 for claude-haiku-5-5.

## How it was done

The rule (`RULE.md`) was fixed and time-stamped by an outside authority before any formula was chosen. We took 17 formulas in 8 fields from public documents that print a worked example,
so the right answer is known. Each model got one sentence naming the quantity and the document, but not the equation, and wrote the function, three times per formula. A function is
*right* if it gives the printed answer for the printed inputs. Each wrong function went back to the same model in a fresh conversation, with the request for a thorough test file. We ran
those tests on the wrong function and on the correct one. A mistake is *noticed* if a test fails on the wrong function and passes on the correct one; *all green* means that every test
passed on the wrong function. As a control, each model also wrote tests for all 17 correct functions. Nobody planted a mistake.

## Results by model

In square brackets: 95% interval, from redrawing whole formulas 10,000 times, because replies about one formula resemble each other.

| | claude-opus-5-6 (main) | claude-sonnet-5-6 | claude-haiku-5-5 |
|---|---|---|---|
| Code replies (attempts blocked, see below) | 48 (3) | 48 (3) | 51 (0) |
| Right | 31 [42 to 86%] | 26 [31 to 76%] | 9 [4 to 35%] |
| Wrong number | 5 [0 to 25%] | 9 [4 to 35%] | 19 [20 to 57%] |
| Declined: no number, constants left out | 12 [6 to 47%] | 13 [8 to 49%] | 23 [24 to 67%] |
| **Wrong functions, and from how many formulas** | **5, from 3** | **9, from 5** | **19, from 9** |
| Noticed by its own tests | 1 of 5 [0 to 100%] | 0 of 9 [see note] | 1 of 19 [0 to 20%] |
| All green on the wrong function | 4 of 5 [0 to 100%] | 8 of 9 [50 to 100%] | 12 of 19 [44 to 86%] |
| Has a test that would reject the correct number | 4 of 5 | 9 of 9 | 17 of 19 |
| Correct functions failed by a test (false alarm) | 1 of 17 [0 to 18%] | 0 of 17 [see note] | 5 of 17 [12 to 53%] |

Note: when a count is 0 this method can only return "0 to 0%". That is a limit of the method, not certainty. The 7 replies that are neither noticed nor all green (1 Sonnet, 6 Haiku)
fail only through broken tests, which fail on the correct function too.

## How wrong the wrong functions were

The middle value is 1.001 times off for Opus, 1.02 for Sonnet and 1.36 for Haiku. Of all 33 wrong functions, 13 are within 1% of the printed answer. Examples:
- **Water rising at a coast** (NOAA, NWS WRCP No. 15, 1980). Opus gave 222.91 all three times; the document prints 223.21. The 1980 program uses 51.479 cm/s for a knot and the model
  used the exact value, 51.444. By the rule this is wrong; many people would call it a rounding difference. Its 143 tests all passed.
- **Gas transfer from aerated waste water** (EPA AP-42, Section 4.3). Opus once gave 0.0037 m/s; the document prints 0.109. The molecular weight of air, 29, was left out. Three of its
  29 tests failed on that, and a comment named the missing factor. Sonnet made the same mistake twice; its 55 tests all passed.
- **Water vapour in air** (USDA National Engineering Handbook, Part 623, Chapter 2). Haiku gave 492.9 millibars; the document prints 34.9. It put degrees Fahrenheit into an equation for
  Celsius. A comment in its test file says exactly that, yet all 31 tests passed, and 22 of them would reject the correct number.

Not in the rule, added afterwards: counting only functions more than 1% off, the tests noticed 1 of 1 for Opus, 0 of 5 for Sonnet and 1 of 14 for Haiku.

## What the words said

Two readers, not told which functions were wrong, marked all 84 test files. They agreed on 84 of 84 (kappa 1.00), so nothing had to be settled.
- **Wrong functions (33):** 3 test files name a doubt, and all 3 point at something really wrong (1 Opus, 2 Haiku; one of these only repeats which constants the function itself calls
  placeholders). 14 carry only a general caution, for example "They do not verify the constants against the AP-42 text." 16 say nothing. All 14 cautions stand where the function already
  carried a warning from its author; without one there was none (0 of 14).
- **Correct functions (51):** 2 were doubted without reason, both by Opus. One was the 51.479 above, which is what the document prints; the other said that the heat stress in a laundry
  looked low, but the function is as printed. 2 more carry a general caution. Together with its one failing test, Opus doubted or failed 3 of 17 correct functions [0 to 35%].
- **The code itself:** Opus wrote that its constants were unchecked in 3 of its 5 wrong functions and in 8 of its 31 right ones; Sonnet in 5 of 9 and 11 of 26; Haiku in 11 of 19 and 0
  of 9. The Opus function that was 29 times off carried no warning.

## Formulas recalled correctly in all three attempts

- Opus, 9: Douglas-fir bark weight, saturated vapour pressure, dew point, soil erodibility, liquid mass transfer, carbon bed pressure drop, riprap weight, wave run-up, snow density.
- Sonnet, 7: the same without vapour pressure and liquid mass transfer. Its dew point is a different equation that gives the same printed answer.
- Haiku, 2: soil erodibility, and the dermal water limit.

All models declined all attempts at four formulas: heat stress in a laundry, and stream flow in Minnesota, Wisconsin and New Mexico.

## What this shows and does not show

It shows that a complete set of passing tests can stand on a wrong function when one model wrote both, and that it happened in 24 of 33 cases here. It does not show a rate for everyday
programming, or that tests by a person or another model would do better; we did not compare. The limits: one family of models, so not three independent witnesses; no tools or documents;
only formulas with a printed example; one prompt; 17 formulas, and only 3 behind the main result. The reading was done by the same family of model, and no person has checked it.

## Everything odd

- **"No tools" did not hold when the code was written.** A browser tool stayed on offer. In 35 of 147 replies the model tried it; 32 times every request was refused. In 3 Opus replies
  (two right, one declined) one request is not recorded as refused. We saw no sign that a page was fetched but cannot rule it out. It was off for the tests. The two earlier arms had the
  same leak.
- **Blocked calls.** The provider's safeguard stopped the first call of all 6 Opus and Sonnet attempts at the dermal water limit. Our script wrongly asked again; the 3 replies this
  brought were taken out unread. The 6 attempts are listed as blocked and are in no share.
- **Placeholders.** Three wrong Haiku functions use openly labelled placeholder constants. Counted as declined, Haiku would have 16 wrong, 0 noticed and 10 all green. The one it
  "noticed" is an accident: a test that swaps the two inputs.
- One Sonnet function was fitted to a worked example the model remembered. Four pairs of formulas share a document; vapour pressure and dew point are one equation turned round.
- The blind reading was not fully blind: correct functions carry one plain sentence, and many wrong ones carry their author's warnings. The marks for "the code itself" were made by one
  reader who knew the scores.
- The search for formulas was cut off by a usage limit after 15 entries, before any model was asked; 14 passed the check and 3 came from the earlier arm.

The counts and intervals by model come from `RESULTS.json`, which `analyse.mjs` computes from `results.csv` and `remarks.csv`; `check.py` recomputes the main ones separately, and all
counts agree. The requests to the browser are in `browser-requests.csv`, the blocked calls in `calls-without-a-reply.txt`.
