# Cases

Other tools that keep a list of known answers in the same format. The Cases page of the site runs any of them in the reader's own browser.

- `cases.json` names them. It may be empty: the page says so and stays complete.
- `<slug>/proof.js` is that tool's own list together with the code it checks, copied unchanged from its repository at the recorded commit.

Each `proof.js` is a separate work under its own licence, named in `cases.json`, and is not covered by the licence of this repository. It is
run apart from everything else, in a worker, and the page links to its source at the recorded commit.

A case is added with `node scripts/add-case.mjs ../its-folder --line "One sentence on what it does."` after that project has been built
(`--site ADDRESS` when it does not live at NAME.vercel.app). The script refuses a list that is empty, needs Node, or has a check that fails, and records the commit, size and SHA-256 of what it copied. The
site's build refuses a file whose SHA-256 is no longer the recorded one.
