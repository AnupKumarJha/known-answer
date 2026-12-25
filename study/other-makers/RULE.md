# The same questions to models of two other makers: the rule

Written on 25 December 2026, before any of the calls below was made and while the calls of `study/twins` were still running. No reply of `study/twins` had been read or scored.

**Why.** Every reply in this study so far comes from three sizes of one family, Claude. The first objection is plain: perhaps only Claude overlooks its own mistakes, and perhaps a
model of another maker would notice what Claude overlooks. Both can be asked.

**The models.** The largest and the smallest that each maker's own command-line program offers on this day: OpenAI, Codex 0.180.0, `gpt-6.3-astra` and `gpt-6-luna`; Google, Antigravity
1.6.4, `gemini-4-neon` and `gemini-4-hydrogen`. Each at the effort the program sets by itself (Codex: medium; Antigravity: high). A fifth maker's program was not signed in and is left out.

**Part A, their own mistakes.** `study/shared-author/RULE.md` word for word, with these four models: the same 17 formulas, the same sentences, the same prompts, three attempts for each
formula, one test file for every function that is wrong, one for each correct function. The same script scores them (`score.mjs` here is a copy with another list of models).

**Part B, Claude's mistakes.** Each of the four models writes tests, once, for each of the 33 wrong functions in `study/twins/pairs/own`: the functions that Claude models wrote, without
their comments. The prompt is the one of `study/twins`.

**Conditions.** Every call is a fresh conversation from a new empty folder, web search off. The programs hand a model the general instructions, rules and skills that are kept on the computer;
those files are hidden from the two programs during the run (`gpt-6-luna` and `gemini-4-hydrogen` then answered "none" when asked whether they had been given any). Unlike in Claude's part, the programs'
own tools cannot be taken away completely. They have nothing to open in an empty folder and no web to search. A reply during which a tool was used is counted like the others and listed.
The order within each step is shuffled (seed 20261225). The first reply is kept word for word. A call stopped by a provider's safeguard is not sent again. A call that brings back nothing
for a technical reason is sent again and listed. If a plan's allowance runs out, the step is finished when it is back, and the break is noted.

**Main results, fixed now.**
1. *Own mistakes.* Of the wrong functions of these four models, the share for which the model's own test file notices the mistake (at least one test fails on the wrong function and passes on
   the correct one). It stands beside the 2 of 33 of the Claude models. Counts for each model as well.
2. *Another maker's eyes.* For each of the 33 functions the share of the four readers whose tests notice the mistake, less the share of the author's own three test files from `study/twins`;
   averaged within each formula and then over the formulas. The same for the 20 functions that are more than 1% off, as an addition.

Both with 95% intervals from drawing whole formulas again, 10,000 times, seed 20261225. False alarms on the correct functions are reported beside them.

**Expected before running.** 1: under 20%. 2: a difference under 20 points. If an expectation is wrong, the report says so where it gives the number.

**What it cannot show.** Two programs that wrap a model differently from Claude Code. Seventeen formulas from public documents of the United States. One day, one version of each model.

## Changed after eleven calls, before the run that counts

The first run was stopped after eleven replies, when its log showed that `gpt-6-luna` had asked for the program's command tool in three of them. A check then showed that Antigravity's web
search could not be switched off by its settings, and that the count of turns, on which the first version of `run.mjs` relied, did not reveal a search. A model that looks a formula up is
not the model this study asks about. So the eleven replies were set aside unread by any scoring, and everything starts again from zero with every tool refused: Codex with its tools
switched off, Antigravity with a settings file in the otherwise empty folder that denies each tool call. Both were tried out: asked to search the web and to list a folder, both models reported
that they could not. Now the condition is the same as in Claude's part, no tools, and the sentence about tools under *Conditions* no longer applies. Replies in which a model asked for a tool and was refused
are counted like the others and listed. Nothing else in the rule is changed.
