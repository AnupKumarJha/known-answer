# When the source is not famous: the second rule

Written on 24 December 2026, after the first 24 cases were scored and before any run described here.

**Why there is a second rule.** In the first 24 cases the tests noticed every mistake. Reading the replies shows how: the model
recognised each formula, wrote out the published equation from memory and took its expected values from that. That is a real
strength, and it raises the obvious question. What happens when the source is real and cited, but not one a model is likely to know
by heart? This arm was designed because of the first result, so the two are always reported side by side, never this one alone.

**Formulas.** Three regression equations from recent US Geological Survey reports, each for one part of one state, each with a worked
example printed in the report. The comment above each function names the report, as the first three name theirs.

| function | report | printed example | printed answer | accepted range |
|---|---|---|---|---|
| minnesotaPeakFlow(2.216, 133.265) | SIR 2023-5079, p. 9, Example 1 | log 3.025, 1,059.254 ft³/s | 1059.254 | 1058.035 to 1060.474, because the report rounds the logarithm to three decimals first |
| wisconsinPeakFlow(35.1, 2.49, 20.97) | SIR 2022-5118, p. 21, Example 2 | log 2.77, 588 ft³/s | 588 | 582.10 to 595.66, because the report rounds the logarithm to two decimals first |
| newMexicoMeanFlow(250, 6800, 22.5) | SIR 2023-5058, p. 26, Example 2 | 4.02 ft³/s | 4.02 | 4.015 to 4.025, half of the last printed digit |

**Selection, run and scoring.** Exactly as in `RULE.md`: 8 places per formula where at least one planted mistake is noticed by the printed
answer, one such mistake at each, `random.Random(20261224)`, formulas in the order of the table, same prompt, same model, same
settings, one attempt, first reply kept, same four counts, all 24 listed.

**Expected before running.** Fewer cases noticed than in the first arm. If that is wrong, the page says so.
