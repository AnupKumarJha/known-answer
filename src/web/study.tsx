/** What has been measured so far, the rules fixed beforehand, and what none of it can show. */
import { cases } from 'virtual:mistake-first';
import { afterCorrect, papers } from 'virtual:study';
import { BothRows, FORMULAS, InWords, missedCases } from './mistake-first.tsx';
import { inRepository, mount, REPOSITORY } from './shell.tsx';

/** A paper from study/, written as Markdown and turned into HTML, escaped, while the site was built. */
const Paper = (props: { html: string }) => (
  <div class="paper" dangerouslySetInnerHTML={{ __html: props.html }} />
);

const signs = cases.filter((c) => c.kind === 'arithmetic');
const traded = signs.filter((c) => ['*/', '/*'].includes(c.was + c.now));
/** Slips of the finger in a printed number. Off by one is a slip of thought, and is not counted here. */
const CONSTANT = ['digit-swap', 'digit-drop', 'digit-double', 'decimal-slip', 'exponent-sign'];
const constants = cases.filter((c) => CONSTANT.includes(c.kind));
const obscureConstants = constants.filter((c) => c.set === 'obscure');
const sum = (key: 'planted' | 'tests' | 'printed') => afterCorrect.reduce((n, r) => n + r[key], 0);
const third = papers.sharedAuthor;

function SharedAuthor() {
  if (third)
    return (
      <section class="group">
        <h2>One author for the code and the tests</h2>
        <p>
          Nothing was planted here. The model wrote a published formula from its name alone, and where that
          came out wrong, the same model wrote the tests for its own code.
        </p>
        <Paper html={third.report.html} />
        <p>
          <a href={inRepository('study/shared-author/RESULTS.json')}>Every attempt, as data</a>
        </p>
      </section>
    );
  if (!papers.sharedRule) return null;
  return (
    <section class="group">
      <h2>Running now: one author for the code and the tests</h2>
      <p>
        So far the mistakes were ours. In the third part nothing is planted: the model writes a published
        formula from its name alone, and where that comes out wrong, the same model writes the tests for its
        own code. The rule was fixed, and its fingerprint signed by an outside time-stamping authority, before
        any formula was chosen. The result will stand at the top of this page, whatever it is.
      </p>
      <details>
        <summary>Read the rule</summary>
        <Paper html={papers.sharedRule.html} />
      </details>
    </section>
  );
}

mount(
  'Study',
  <div class="page with-margin">
    <h1 class="page-title">Do an AI’s own tests notice its mistakes?</h1>
    <p class="lead">
      Often, yes. For a formula that a model knows by heart, its tests are a good alarm. For a formula it does
      not know, a plausible slip can get locked in, and every test stays green. This is what we have measured,
      with every reply to read.
    </p>
    <aside class="margin">
      <p>
        “How do we validate LLM-written tests? What does correct mean when code and tests share an author?”
      </p>
      <p>
        Two open questions listed by the{' '}
        <a href="https://researchsoftwarecatalyst.fund/what-we-fund/">Research Software Catalyst</a>. This
        page is one small answer.
      </p>
    </aside>

    {third && <SharedAuthor />}

    <section class="group">
      <h2>The mistake was there first</h2>
      <p>
        We put one mistake into a correct function, showed it to claude-opus-5-6, and asked for a thorough
        unit test file. A mistake counts as noticed if at least one test fails on the wrong code and passes on
        the correct code.
      </p>
      <BothRows />
      <p>
        The two rows belong together: the second set was added after the result of the first was known,
        because the first had shown only what the model remembers. The published worked examples notice all{' '}
        {cases.length}, by construction: only mistakes that they notice were drawn.
      </p>
      <InWords />
      <p>
        <a href="./#mistake-first">
          All {cases.length} cases, with the replies, to run again in your browser
        </a>
      </p>
    </section>

    <section class="group">
      <h2>The code was right when the tests were written</h2>
      <p>
        The usual order: correct code first, then the AI’s tests, then every single mistake that could be
        planted. Here the AI’s tests did at least as well as the printed answers for all three formulas.
      </p>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region has to be reachable by keyboard. */}
      <section class="wide" tabIndex={0} aria-label="Mistakes noticed, by formula">
        <table class="ruled">
          <thead>
            <tr>
              <th>Formula</th>
              <th>Planted</th>
              <th>Noticed by the AI’s tests</th>
              <th>Noticed by the printed answers</th>
            </tr>
          </thead>
          <tbody>
            {afterCorrect.map((r) => (
              <tr key={r.slug}>
                <td>{FORMULAS[r.slug]}</td>
                <td>{r.planted}</td>
                <td>{r.tests}</td>
                <td>{r.printed}</td>
              </tr>
            ))}
            <tr>
              <td>
                <strong>All three</strong>
              </td>
              <td>{sum('planted')}</td>
              <td>{sum('tests')}</td>
              <td>{sum('printed')}</td>
            </tr>
          </tbody>
        </table>
      </section>
    </section>

    {!third && <SharedAuthor />}

    <section class="group">
      <h2>What to hold against these numbers</h2>
      <ol class="plain-list">
        <li>
          They were first scored with small scripts and Vitest, before this tool existed. The tool’s own test
          suite now reproduces the table from the stored replies.
        </li>
        <li>
          The model saw TypeScript, could not open the report or run its tests, and got one attempt. So this
          measures the first tests a model writes, and nothing about what it does after a red one. It was
          meant to have no tools; a browser tool stayed on offer by mistake, and one of the 48 conversations
          asked for it and was refused.
        </li>
        <li>
          Of the {cases.length} mistakes, {signs.length} are swapped signs, and {traded.length} of those trade
          multiply and divide, which nobody would call a copying slip. {constants.length} are slips in a
          printed constant; {obscureConstants.length} of these fell among the little-known formulas, and{' '}
          {obscureConstants.filter((c) => !c.noticed).length} of the {obscureConstants.length} were missed.
          That is a hint, not a result.
        </li>
        <li>
          The 24 cases of each row come from only three formulas, so the true uncertainty is wider than the
          intervals shown.
        </li>
        <li>
          Each rule was committed before its runs, but on the author’s own computer, and the repository became
          public later. For these two sets the order is the author’s word and the order of the commits. From
          the third part on, a fingerprint of the rule goes to a public time-stamping authority:{' '}
          <a href={inRepository('study/TIMESTAMPS.md')}>check it yourself</a>.
        </li>
      </ol>
      <p>
        The {missedCases.length} misses are not a verdict on AI-written tests, or on this model. They show
        that a green run and a right number are two different things.
      </p>
    </section>

    {papers.plan && (
      <section class="group">
        <h2>Next: nine whole projects</h2>
        {papers.outcome ? (
          <Paper html={papers.outcome.html} />
        ) : (
          <p>
            Results are pending. The plan was fixed on 24 December 2026, before any of the nine projects was
            measured; <a href={`${REPOSITORY}/commits/main/study/PLAN.md`}>its history</a> shows whether it
            has changed since.
          </p>
        )}
        {papers.deviations && <Paper html={papers.deviations.html} />}
        <details>
          <summary>Read the plan</summary>
          <Paper html={papers.plan.html} />
        </details>
      </section>
    )}

    <section class="group">
      <h2>Everything, as files</h2>
      <p>
        The <a href={`${REPOSITORY}/tree/main/study`}>study folder</a> holds the rules, the drawn cases, every
        reply word for word and the scores. Its files are sealed: a list of fingerprints is compared in every
        test run.
      </p>
    </section>
  </div>,
);
