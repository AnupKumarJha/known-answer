---
name: known-answer
description: Check research code against numbers that somebody else published, and measure whether those checks would notice a mistake. Use when writing or changing code that computes a formula, a statistic, a unit conversion or a physical or medical quantity, and before saying that such code is right.
---

# Known answers for research code

If you write the code and also decide what it should give, one misunderstanding of yours fits both. A number printed by somebody else does not
share it. This page tells you how to find such numbers, write them down and measure what they would notice.

## 1. Look for the number before you write any test

Search for one of these, in this order:

1. a worked example in the publication that gives the formula
2. a printed table or chart made with it
3. certified values, such as the NIST Statistical Reference Datasets
4. the documented output of another program that shares no code with this one

Then **open the source** and copy the number exactly as it is printed, with its page, table or line and its address.

- Never write a number from memory and call it a source. You can recall a wrong digit, or a value that was never printed.
- If you cannot open the source, say so in your answer and leave the check out. Do not put an address you have not opened.
- Do not run the code and paste its output as the expected value. That compares the code with itself.
- Compare the code with the number before you write any other test. Tests written from wrong code hold its mistakes in place.
- If the code disagrees with the source, let the check fail and say so. Do not skip it, do not mark it as expected to fail, do not
  change the expected value and do not widen the tolerance. Find out why.
- Repair from the source, never from the number. Open it and compare the equation, the constants and the units one by one. A factor or
  an offset worked out from the printed answer turns this check green and can leave the code wrong for every other input.
- Keep one printed answer for other inputs back, and compare it after the repair. If the document prints only one, say so.
- If you cannot find the mistake, leave the code as it is, leave the check red and say what you looked at.
- If the source is at fault, keep the check, state the reason in `knownDifference` and write the answer your code gives beside it as
  `codeGives`. The reason then covers that one answer: if the code moves away from it, the check fails.

## 2. Write the list

In a TypeScript project the list can be `src/proof/checks.ts`. For everything else use `known-answers.json`, next to the code:

```json
{
  "knownAnswers": 1,
  "code": ["wind.js"],
  "groups": [{
    "id": "chart", "title": "National Weather Service chart", "about": "Cells of the printed wind chill chart.",
    "checks": [{
      "id": "nws-0-15",
      "claim": "At 0 °F and a 15 mph wind the wind chill is -19 °F",
      "source": {
        "title": "NWS Wind Chill Chart", "where": "text beside the chart",
        "url": "https://www.weather.gov/safety/cold-wind-chill-chart"
      },
      "printed": "-19", "expected": -19, "tolerance": 0.5, "toleranceReason": "the chart prints whole degrees",
      "run": { "js": "wind.js#windChill", "args": [0, 15] }
    }]
  }]
}
```

- `printed` is the text on the page and `expected` the same value as a number. The tool compares the two, so a digit swapped while
  typing is an error. If you had to convert a unit, say how in `conversion`, for example "the table prints percent".
- `tolerance` is half a unit of the last printed digit, unless you can say why not in `toleranceReason`.
- `run` is `{"js": "file#function", "args": []}`, `{"python": "file.py:function", "args": []}` or, for any other language,
  `{"command": ["Rscript", "model.R", "0", "15"]}`, a program that prints one number.
  Code that runs for more than 60 seconds is stopped; add `"seconds": 300` to `run` to allow more.
- `"expected": "refuses"` means that the code must decline this input.

Keep these checks apart from your own unit tests, in separate files. Your unit tests are useful, but they are your reading of the code.

## 3. Run it

It is not on npm. `npx github:AnupKumarJha/known-answer COMMAND` works without installing (Node 22.18 or later):

| command | what it tells you |
|---|---|
| `known-answer run` | whether the code agrees with every published value |
| `known-answer lint` | what is weak in the evidence: no page, a tolerance wider than the printed digits, a check that cannot fail |
| `known-answer plant` | which small mistakes, planted in the code one at a time, no check would notice |
| `known-answer next` | which cell of a printed table to look up next, if the list has a `grid` |
| `known-answer say` | the result as a paragraph for a paper or a pull request |

`plant` and `next` work on JavaScript, TypeScript and Python. A list starts programs on the computer: look at a list from somebody else with
`known-answer run --dry` first.

`next` gives only the inputs. Look the value up in the printed table yourself; do not take the code's own answer.

## 4. What to do with the result

Repair everything that `lint` says must be fixed. Take the unnoticed mistakes of `plant` one line at a time:

- No check reaches the line: look for a published value that does, for example near the edge of the range.
- The mistake stayed within the tolerance: look for a value printed with more digits, or at larger inputs.
- No answer changed: try inputs where the changed term is not zero or one. Some mistakes can never change an answer.

If no published value exists for a line, say so. Do not invent one.

## 5. What to report

- How many published values the code was compared with, from which sources, and how many agree.
- Every difference, with the reason.
- The lines on which a mistake could go unnoticed.
- Which sources you opened, and which you could not.

Do not turn the share of noticed mistakes into a claim that the code is right. Agreement shows that the source was copied faithfully. It does not
show that the formula fits the question.
