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

/** The third part, added up over its models: functions the models got wrong, and how many of those their own tests noticed. */
type Count = { count: number };
type Arm = { code: { wrong: Count }; own_tests_on_wrong_code: { noticed: Count; all_green: Count } };
const arms = Object.values((third?.results as { models?: Record<string, Arm> } | undefined)?.models ?? {});
const own = {
  wrong: arms.reduce((n, a) => n + a.code.wrong.count, 0),
  noticed: arms.reduce((n, a) => n + a.own_tests_on_wrong_code.noticed.count, 0),
  green: arms.reduce((n, a) => n + a.own_tests_on_wrong_code.all_green.count, 0),
};
const planted = { all: cases.length, noticed: cases.length - missedCases.length };

/** The matched pairs: test files that noticed a mistake of the model's own, and a planted one in the same formula. */
type Half = { files: number; yes: number };
const twins = papers.twins;
const pairs = (twins?.results as { main_result?: { own: Half; twin: Half } } | undefined)?.main_result;

function Twins() {
  if (!twins) return null;
  return (
    <section class="group">
      <h2>The two side by side</h2>
      <p>
        The first parts left this open: what happens to a model’s own mistake beside a planted one, in the
        same formula, with the answer moved about as far? We wrote down what we expected before the first run,
        and it was wrong.
      </p>
      <Paper html={twins.report.html} />
      <p>
        <a href={inRepository('study/twins/RESULTS.json')}>Every count, as data</a>
      </p>
    </section>
  );
}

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
          The report is sealed as it was written. What it gets wrong is in{' '}
          <a href={inRepository('study/CORRECTIONS.md')}>the corrections</a>: three of the 17 formulas had
          been chosen before the rule, and a browser tool was on offer while the functions were written.
        </p>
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
        the new formulas were chosen. The result will stand at the top of this page, whatever it is.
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
      Mostly, when we planted a slip in a correct formula and asked the largest model: {planted.noticed} of{' '}
      {planted.all}.
      {own.wrong > 0 && (
        <>
          {' '}
          Hardly ever when the model had made the mistake itself: {own.noticed} of {own.wrong}, and on{' '}
          {own.green} of those every test passed.
        </>
      )}
      {pairs && (
        <>
          {' '}
          Set side by side in the same formulas, most of that gap went away: {pairs.own.yes} of{' '}
          {pairs.own.files} test files noticed a model’s own mistake, {pairs.twin.yes} of {pairs.twin.files} a
          planted one. What seems to count is whether the model knows the formula.
        </>
      )}{' '}
      Every reply that was scored is here to read.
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

    <Twins />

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
        {own.wrong > 0 && (
          <li>
            The first planted mistakes and the models’ own are not in the same formulas, not from the same
            models and not of the same size. The pairs at the top of this page were made for that reason, and
            they take most of the gap away. They come from ten formulas and one family of models.
          </li>
        )}
        <li>
          The planted cases were first scored with small scripts and Vitest, before this tool existed. The
          tool’s own test suite now reproduces the table from the stored replies.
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

    <section class="group">
      <h2>What others have found</h2>
      <p>
        We are not the first to ask. We read these on 25 December 2026, after our own runs. They use general
        programs and engineering code; here the formulas are published, so a printed answer says who is right.
      </p>
      <ul class="plain-list">
        <li>
          <a href="https://arxiv.org/abs/2607.05139">Konstantinou, Tambon and Papadakis, 2026</a>: nearest to
          our third part. Tests that five models wrote after their own faulty code found 14% of the faults;
          tests written without seeing it found 25%.
        </li>
        <li>
          <a href="https://arxiv.org/abs/2611.21176">Hamdi, Shor and Lejeune, 2026</a>: finite element code.
          Of 249 wrong programs that AI agents had submitted, the tests shared an error with the code in
          28.5%, as judged by language models.
        </li>
        <li>
          <a href="https://arxiv.org/abs/2409.09464">Huang and others, 2024</a>: models that are shown wrong
          code write worse tests than models that are shown correct code. They also found models “less likely
          to be misguided by the code they generate by themselves”, which spoke against our first gap, and our
          own pairs now shrink it.
        </li>
        <li>
          <a href="https://arxiv.org/abs/2412.14137">Mathews and Nagappan, 2024</a>: of three test-writing
          tools that were given students’ wrong programs, two kept tests that accept the mistake and threw out
          tests that would have shown it.
        </li>
        <li>
          <a href="https://homes.cs.washington.edu/~mernst/pubs/mutation-effectiveness-fse2014-abstract.html">
            Just and others, 2014
          </a>
          : in five Java projects, tests that notice more planted mistakes also find more real faults. Whether
          that holds when one model writes both the code and the tests is the open question here.
        </li>
        <li>
          <a href="https://doi.org/10.1145/3180155.3180183">Papadakis and others, 2018</a>: dispute how strong
          that link is. With the size of the test suite held equal it was weak, though a higher score still
          went with finding more faults.
        </li>
      </ul>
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
