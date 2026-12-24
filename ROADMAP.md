# Roadmap

What was left out of the first release, and why. Nothing here is promised for a date.

## The study

- **One author for the code and the tests.** The rule is in `study/shared-author/RULE.md`. The page and the README show the result as soon as its
  numbers and its report are in the repository.
- **Nine whole projects.** The plan is in `study/PLAN.md` and the runner is ready. It waits until the nine projects are released.
- **A person's reading of the 48 replies.** So far only copies of the model that wrote them have read them.

## The tool

- **Review by a statistician and by somebody who maintains research software.** Until then, treat the intervals and the choice of mistakes as unreviewed.
- **Your own code on the site.** The parser is small enough to run in a browser, but pasted code would have to run there too, and that needs a safe
  place to run it. The command line does this today.
- **Planting in R, Julia, Fortran and C.** These can already be checked with `run` and questioned with `lint`, as commands. Planting needs a parser for each.
- **Missing and extra lines.** The planted mistakes change one thing on a line. Forgetting a step altogether is a real mistake that is not imitated.
- **Two mistakes at once.** Rarely tells more than two single ones, and there are very many pairs.
- **Jupyter notebooks.** Move the function into a file for now.
- **An editor plugin.** The command line comes first.

Not planned: a hosted service, accounts, a score or badge, and any call to a language model from the tool.
