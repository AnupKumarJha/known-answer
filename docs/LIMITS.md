# What this cannot tell you

1. **Agreement with a source is not fitness for a purpose.** It shows that the formula was copied faithfully. It does not show that the formula applies to your case, your
   units, your range or your patients. If you misread the method in the same way as the source describes it, every check passes.

2. **The planted mistakes are small and single.** A digit, a sign, a comparison, a bracket. A forgotten step, a wrong method, a wrong order of steps, wrong input data and two mistakes that
   cancel each other are not imitated.

3. **The share depends on which kinds of mistake are planted.** It is not comparable between projects of different sorts: code full of constants offers other mistakes than code
   full of loops. It is not the chance of noticing a real mistake, and "92% noticed" does not mean that the code is 92% right. Use it to find the lines nobody watches.

4. **The intervals are somewhat too narrow.** They treat the mistakes as independent, but mistakes on one line are alike: a check that notices one tends to notice its neighbours. If every
   possible mistake was planted there is no chance error at all, and the interval only says how firm the share would be as a sample of such mistakes.

5. **Mistakes that cannot matter are counted as unnoticed.** Changing `x < 5` to `x <= 5` means nothing if x is never 5. No program can decide this in general. So the share can be too low, and 100% may
   be out of reach. Read the unnoticed lines instead of chasing the number.

6. **Some places are left alone.** In every language: text, and `+` that joins text (found while running; such places are set aside and counted); hexadecimal, octal and
   binary numbers; types, imports and names.
   - JavaScript and TypeScript: BigInt, enums, names of fields, decorators, `++` and `--`. The number in `a[0]` is changed, but not into `a[0 + 1]`.
   - Python: decorators, type hints, the patterns of `match`, and the text of f-strings. The formulas inside an f-string's braces are not changed either.
   - Code that is reached only through an installed package is run and not changed.

7. **A source may be wrong.** Two of our own 84 values differ from the publication because of how it rounded. A certified value and a worked example in a blog do not weigh the same, and the tool does
   not weigh them. It only looks at the address: whether one is given, and whether it is your own repository or a chat assistant. It never opens the address, so it cannot tell whether the page says what you say.

8. **Very small numbers.** Beside the stated tolerance the harness allows 1e-12, or 1e-12 of the value if it is above 1. A published value near 1e-12 or below would match almost anything. `lint`
   demands another unit, such as "in units of 1e-31 kg".

9. **A stated difference is checked against your own code.** Where the code differs from the source, the list gives a reason (`knownDifference`) and the answer the code gives
   (`codeGives`). Such a check fails when the code moves away from that answer, but it no longer compares the code with anything published. So it is reported as a difference, never as a
   match, and it is not counted as noticing planted mistakes. In a TypeScript list `codeGives` can be left out. Then **no answer at all can fail the check**, 9999 as little as 4, and
   `lint` says that this must be repaired.

10. **The typed value is compared with the printed text, not with the publication.** `expected` must be the number in `printed`, or the list must say how it was converted. The tool cannot
   see that both were copied wrongly, and it does not work the conversion out. `lint` asks you to.

## Practical limits

- Only JavaScript, TypeScript and Python can have mistakes planted. Any other language can be checked and questioned.
- `known-answer page` cannot run Python or commands in the browser. It shows the values from the last run and says so.
- Lists that need a server, a database or a browser are outside what a thread can hold. Pass the data in.
- A check that is still running after 60 seconds is stopped and named; `"seconds"` allows more. The exception is a TypeScript list whose own files never finish loading: it is
  read before anything can stop it, and hangs until you press Ctrl+C.
- In Python the child process has a time limit and no memory limit, and a loop written as a comprehension has no counter; if it never ends, the time limit stops it.
  Compiled code, such as a call into NumPy, cannot be interrupted: then the whole run ends ten seconds later, with a message, and the other checks give no result.
- Python packages that are partly compiled, such as NumPy, are used as installed and not changed. The program must be able to load more than once in one process.
- More than 2,000 possible mistakes are sampled, unless you raise `--max`. The report says when.
- `same-commit` needs the history: a shallow clone, or files not yet committed, give "cannot tell".

## This project itself

- One AI wrote the code, the tests, the linter's rules and these documents. No statistician, no numerical analyst and no maintainer of research software has reviewed them.
- Nobody outside the project has used it that we know of.
- The formulas on the site may be broken on purpose. Do not take a wind chill, a depth or a kidney value from it for any real use.
