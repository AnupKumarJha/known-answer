# How the AI-written unit tests were made

Rule, written down before the first run on 24 December 2026 and before any mutant of these functions had been made:

- One prompt, the same for all three functions, with the function's source pasted below it and nothing else.
- Model: claude-opus-5-6, run through Claude Code 2.1.357 in print mode from an empty folder, with every customisation
  switched off (`--safe-mode`) and no tools, so it could not run its tests, search or see this project.
- One attempt per function. The first reply is kept word for word. No reply was discarded, edited or asked for again.
- The model was not told that its tests would be compared with anything.
- A test that fails on the unchanged function would be listed as such and left out of the comparison, because a developer would
  not have kept it.

Prompt:

    Write a thorough unit test file for this TypeScript function, using Vitest. Import the function from './FILE'.
    Reply with the contents of the test file only.
