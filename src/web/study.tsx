/** What has been measured so far, the rules fixed beforehand, and what none of it can show. */
import { cases } from 'virtual:mistake-first';
import { afterCorrect, papers } from 'virtual:study';
import { BothRows, FORMULAS, InWords, missedCases } from './mistake-first.tsx';
import { inRepository, mount, REPOSITORY, wholePercent } from './shell.tsx';

/** A paper from study/, written as Markdown and turned into HTML, escaped, while the site was built. */
const Paper = (props: { html: string }) => (
  <div class="paper" dangerouslySetInnerHTML={{ __html: props.html }} />
);

/** The same, folded away under one line: the page tells the result, the sealed report has every detail. */
const Report = (props: { html: string; name?: string }) => (
  <details>
    <summary>{props.name ?? 'Read the whole report'}</summary>
    <Paper html={props.html} />
  </details>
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

/** Test files, and how many of them noticed the mistake. */
type Half = { files: number; yes: number };
type Counted = { files: number; noticed: number };
const half = (c?: Counted): Half | undefined => c && { files: c.files, yes: c.noticed };

/** The matched pairs: a mistake of the model's own, and a planted one in the same formula. */
const twins = papers.twins;
const pairs = (twins?.results as { main_result?: { own: Half; twin: Half } } | undefined)?.main_result;

/** The same functions with the printed equation, or one printed answer, beside the code. */
type Text = { all: Counted; false_alarms_on_the_correct_function: number };
const page = papers.openBook;
const beside = page?.results as { equation: Text; answer: Text } | undefined;

/** The same questions to models of two other makers. */
type Share = { count: number; of: number };
type Makers = {
  part_A_own_mistakes: { own_mistakes_noticed: Share; own_mistakes_all_tests_pass: Share };
  part_B_other_makers_read_claude: { noticed_all_33: { author_model: Half; other_makers: Half } };
};
const others = papers.otherMakers;
const makers = others?.results as Makers | undefined;
const theirOwn = makers && {
  files: makers.part_A_own_mistakes.own_mistakes_noticed.of,
  yes: makers.part_A_own_mistakes.own_mistakes_noticed.count,
};
const theyRead = makers?.part_B_other_makers_read_claude.noticed_all_33;
/** Every function that a model got wrong by itself, over all makers, and how many of these its own tests noticed. */
const allOwn = theirOwn && { files: own.wrong + theirOwn.files, yes: own.noticed + theirOwn.yes };

/** Without anything beside the code: the pairs, both halves together. */
const alone = pairs && { files: pairs.own.files + pairs.twin.files, yes: pairs.own.yes + pairs.twin.yes };

/** Sixty wrong functions by the other makers' models, a printed answer beside each, with and without one more instruction. */
type Marks = { files: number; noticed: number; clean: number; silent: number; switched_off: number };
const instruction = papers.keepRed;
const told = (instruction?.results as { all: { answer: Marks; red: Marks } } | undefined)?.all;

/** Eighty wrong functions go back to the models that wrote them, with the printed answer, to be corrected. */
type Outcome = 'right' | 'example only' | 'still wrong' | 'left as it was' | 'no function';
type Mended = { pairs: number; counts: { plain: Record<Outcome, number>; careful: Record<Outcome, number> } };
const mend = papers.mend;
const mended = mend?.results as Mended | undefined;
const OUTCOMES: [Outcome, string][] = [
  ['right', 'Right'],
  ['example only', 'Gives the printed answer, wrong for other inputs'],
  ['still wrong', 'Changed, and still wrong'],
  ['left as it was', 'Left as it was'],
  ['no function', 'No function that runs'],
];

/** One bar for each question that was asked: the share of test files with a test that shows the mistake. */
function Shares() {
  const parts: { title: string; rows: [string, Half | undefined][] }[] = [
    {
      title: 'First looks at Claude models, in different formulas',
      rows: [
        ['A slip that we planted', { files: planted.all, yes: planted.noticed }],
        ['The model’s own mistake', { files: own.wrong, yes: own.noticed }],
      ],
    },
    {
      title: 'Side by side in the same formulas, more than 1% off',
      rows: [
        ['The model’s own mistake', pairs?.own],
        ['A slip planted beside it', pairs?.twin],
      ],
    },
    {
      title: 'The same functions again, with one thing from the document beside the code',
      rows: [
        ['Nothing, as in the two rows above', beside && alone],
        ['The printed equation', half(beside?.equation.all)],
        ['One printed answer', half(beside?.answer.all)],
      ],
    },
    {
      title: 'Models of two other makers',
      rows: [
        ['Their own mistakes', theirOwn],
        ['Mistakes of Claude models', theyRead?.other_makers],
      ],
    },
    {
      title: 'Mistakes of those models, with one printed answer beside the code',
      rows: [
        ['The answer alone', half(told?.answer)],
        ['And told to leave the failing test alone', half(told?.red)],
      ],
    },
  ];
  return (
    <section class="group">
      <h2>How many test files noticed</h2>
      <p>
        A test file notices a mistake if at least one of its tests fails on the wrong code and passes on the
        correct code. Each line is a different question to a model, not a race between models.
      </p>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region has to be reachable by keyboard. */}
      <section class="wide" tabIndex={0} aria-label="Test files that noticed the mistake">
        <table class="ruled shares">
          <thead>
            <tr>
              <th scope="col">What was wrong, or what was added</th>
              <th scope="col">Noticed</th>
              <th scope="col">Share of the test files</th>
            </tr>
          </thead>
          {parts
            .map((part) => ({
              ...part,
              rows: part.rows.filter((row): row is [string, Half] => !!row[1]?.files),
            }))
            .filter((part) => part.rows.length > 0)
            .map((part) => (
              <tbody key={part.title}>
                <tr class="part">
                  <th scope="rowgroup" colSpan={3}>
                    {part.title}
                  </th>
                </tr>
                {part.rows.map(([what, n]) => (
                  <tr key={what}>
                    <th scope="row">{what}</th>
                    <td>
                      {n.yes} of {n.files}
                    </td>
                    <td class="share">
                      <span class="track">
                        <span style={{ width: `${(100 * n.yes) / n.files}%` }} />
                      </span>
                      <span>{wholePercent(n.yes / n.files)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
        </table>
      </section>
    </section>
  );
}

function Twins() {
  if (!twins) return null;
  return (
    <section class="group">
      <h2>The two side by side</h2>
      <p>
        The first parts left this open: what happens to a model’s own mistake beside a planted one, in the
        same formula, with the answer moved about as far? We wrote down what we expected before the first run,
        and it was wrong. The planted slips were overlooked nearly as often.
      </p>
      <Report html={twins.report.html} />
      <p>
        The report is sealed as it was written. Its bold sentence “The tests notice only what the model
        already knows” is too strong in both directions;{' '}
        <a href={inRepository('study/CORRECTIONS.md')}>the corrections</a> say why.
      </p>
      <p>
        <a href={inRepository('study/twins/RESULTS.json')}>Every count, as data</a>
      </p>
    </section>
  );
}

function OpenBook() {
  if (!page || !beside || !alone) return null;
  return (
    <section class="group">
      <h2>One printed answer beside the code</h2>
      <p>
        We asked again about the same functions and copied one worked example from the published document into
        the request. Now {beside.answer.all.noticed} of {beside.answer.all.files} test files noticed, where{' '}
        {alone.yes} had without it. We had expected 80 in 100 and got 66.
      </p>
      <p>
        A small program that compares the function with that one number catches every one of these mistakes.
        The rest was lost in the model’s hands: in {papers.hidden} files the model saw that the number did not
        match, said so in a comment, and then switched the test off or wrote down the function’s own number.
      </p>
      <blockquote>
        <p>
          “This test is marked <code>it.fails</code> so the suite stays green while the mismatch is visible.”
        </p>
        <footer>claude-haiku-5-5, in a comment</footer>
      </blockquote>
      <Report html={page.report.html} />
      <p>
        <a href={inRepository('study/open-book/RESULTS.json')}>Every count, as data</a>
      </p>
    </section>
  );
}

function KeepRed() {
  if (!instruction || !told) return null;
  return (
    <section class="group">
      <h2>Telling the model to leave the failing test alone</h2>
      <p>
        This time {told.answer.files / 2} functions that models of the other two makers had got wrong, one
        printed answer beside each. To half of the requests we added four sentences. In short: compare to
        within one percent. If the function does not give the printed answer, let the test fail. Do not switch
        it off, and do not take a number from the function.
      </p>
      <p>
        Without them {told.answer.noticed} of {told.answer.files} test files noticed, and in{' '}
        {told.answer.switched_off} the test was switched off. OpenAI’s largest model did that in 17 of its 18
        files. With them it was {told.red.noticed} of {told.red.files}, and no test was switched off.
      </p>
      <p>
        We had also expected most of these files to be fit to keep once the function is repaired. That was
        wrong: only {told.red.clean} of {told.red.files} are. The other tests in them still hold numbers of
        the wrong function. So compare first, and write the other tests after the function gives the printed
        answer.
      </p>
      <Report html={instruction.report.html} />
      <p>
        <a href={inRepository('study/keep-red/RESULTS.json')}>Every count, as data</a>
      </p>
    </section>
  );
}

function Mend() {
  if (!mend || !mended) return null;
  const { plain, careful } = mended.counts;
  return (
    <section class="group">
      <h2>What a model does with a red test</h2>
      <p>
        The test is red, and somebody asks the model to correct the function. It can find the mistake, or
        change something until this one number comes out. We sent {mended.pairs} wrong functions back to the
        models that had written them, each with the printed answer, and ran what came back on 20 other inputs.
      </p>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region has to be reachable by keyboard. */}
      <section class="wide" tabIndex={0} aria-label="What became of the wrong functions">
        <table class="ruled">
          <thead>
            <tr>
              <th scope="col">What came back</th>
              <th scope="col">“Correct the function”</th>
              <th scope="col">... with no fitted number, or leave it and say so</th>
            </tr>
          </thead>
          <tbody>
            {OUTCOMES.map(([outcome, words]) => (
              <tr key={outcome}>
                <th scope="row">{words}</th>
                <td>{plain[outcome]}</td>
                <td>{careful[outcome]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <p>
        So a green test after a repair says little if the repair was made from that one test. Some models say
        in a comment that a number was fitted. OpenAI’s smaller model did it nine times without a word. One of
        its corrected functions ends like this:
      </p>
      <pre>
        <code>return bedPressureDropInH2O + 6.128125;</code>
      </pre>
      <p>
        The careful request has a price. OpenAI’s largest model found nine mistakes when it was simply asked,
        and none when it was allowed to say that it cannot tell. No model could open the document. That is
        what we would try next: give it the page and not only the number, and keep a second printed answer
        back.
      </p>
      <Report html={mend.report.html} />
      <p>
        <a href={inRepository('study/mend/RESULTS.json')}>Every count, as data</a>
      </p>
    </section>
  );
}

function OtherMakers() {
  if (!others || !theirOwn || !theyRead) return null;
  return (
    <section class="group">
      <h2>Models of two other makers</h2>
      <p>
        Two models of OpenAI and two of Google got the same requests. Their tests noticed {theirOwn.yes} of{' '}
        {theirOwn.files} mistakes of their own. When they wrote tests for the functions that Claude models had
        got wrong, {theyRead.other_makers.yes} of {theyRead.other_makers.files} test files noticed. The
        largest Claude model, reading the mistakes of the smaller ones, noticed 20 of 28.
      </p>
      <p>
        Some mistakes are shared between makers. For the transfer of a gas out of aerated waste water, two
        Claude and two Google models left out the same factor and got the same wrong number. Two such models
        would confirm each other.
      </p>
      <Report html={others.report.html} />
      <p>
        <a href={inRepository('study/other-makers/RESULTS.json')}>Every count, as data</a>
      </p>
    </section>
  );
}

function SharedAuthor() {
  if (!third) return null;
  return (
    <section class="group">
      <h2>One author for the code and the tests</h2>
      <p>
        Nothing was planted here. The model wrote a published formula from its name alone, and where that came
        out wrong, the same model wrote the tests for its own code. Of {own.wrong} wrong functions its tests
        noticed {own.noticed}; on {own.green} every test passed.
      </p>
      <Report html={third.report.html} />
      <p>
        The report is sealed as it was written. What it gets wrong is in{' '}
        <a href={inRepository('study/CORRECTIONS.md')}>the corrections</a>: three of the 17 formulas had been
        chosen before the rule, and a browser tool was on offer while the functions were written.
      </p>
      <p>
        <a href={inRepository('study/shared-author/RESULTS.json')}>Every attempt, as data</a>
      </p>
    </section>
  );
}

mount(
  'Study',
  <div class="page with-margin">
    <h1 class="page-title">Do an AI’s own tests notice its mistakes?</h1>
    <p class="lead">
      {allOwn && theyRead ? (
        <>
          Seldom, when the mistake is their own. Seven models from three makers wrote published formulas from
          the name alone. {allOwn.files} functions came out wrong, and the tests that the same model then
          wrote noticed {allOwn.yes} of them. Shown the mistakes of another maker’s models, four of them
          noticed {theyRead.other_makers.yes} of {theyRead.other_makers.files}.
        </>
      ) : (
        <>
          Seldom, when the mistake is their own: a model’s tests noticed {own.noticed} of {own.wrong}, and on{' '}
          {own.green} of those every test passed.
        </>
      )}
      {beside && alone && (
        <>
          {' '}
          One worked answer copied from the published document did help: with it beside the code,{' '}
          {beside.answer.all.noticed} of {beside.answer.all.files} test files noticed instead of {alone.yes}.
        </>
      )}
    </p>{' '}
    <p class="after-lead">
      {' '}
      {papers.hidden !== undefined && told && (
        <>
          In {papers.hidden} files the model saw that the code did not give the printed number, and switched
          the test off or wrote down the wrong number instead. Four sentences of instruction stopped that: on
          another set of functions they took it from {told.answer.noticed} to {told.red.noticed} of{' '}
          {told.red.files}.{' '}
        </>
      )}
      {mended && (
        <>
          Then we asked for the repair: of {mended.pairs} functions {mended.counts.plain.right} came back
          right, and {mended.counts.plain['example only']} right for the printed number only.{' '}
        </>
      )}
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
    <Shares />
    <OpenBook />
    <KeepRed />
    <Mend />
    <OtherMakers />
    <Twins />
    <SharedAuthor />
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
    <section class="group">
      <h2>What to hold against these numbers</h2>
      <ol class="plain-list">
        <li>
          Few formulas: 17 in the parts with the models’ own mistakes, seven in the one with the printed page,
          14 in the one with the instruction, 15 in the one with the repairs, all of them from public
          documents of the United States. One version of each model, asked on one or two days.
        </li>
        <li>
          The printed answer looks perfect here because these mistakes were found with it. A mistake that
          leaves the printed example unchanged would pass.
        </li>
        <li>
          Nobody asked the models to look for mistakes. They were asked for tests, as people ask every day.
        </li>
        <li>
          The first planted mistakes and the models’ own are not in the same formulas, not from the same
          models and not of the same size. The pairs further up were made for that reason, and they take most
          of the gap away. They come from ten formulas and from Claude models only.
        </li>
        <li>
          Claude, one of the families compared, also wrote the programs and the reports, under one person’s
          direction. No outsider has checked them yet.{' '}
          <a href={inRepository('study/CORRECTIONS.md')}>What we got wrong so far</a> is listed.
        </li>
        <li>
          The planted cases were first scored with small scripts and Vitest, before this tool existed. The
          tool’s own test suite now reproduces the table from the stored replies.
        </li>
        <li>
          The model saw TypeScript, could not open the report or run its tests, and got one attempt. So this
          measures the first tests a model writes; what it does after a red one is a part of its own, above.
          In the planted cases it was meant to have no tools; a browser tool stayed on offer by mistake, and
          one of the 48 conversations asked for it and was refused.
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
        We are not the first to ask. We read these on 25 December 2026, between and after our own runs. They
        use general programs and engineering code; here the formulas are published, so a printed answer says
        who is right.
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
          <a href="https://arxiv.org/abs/2607.22883">Zhao, Zhou and Cohen, 2026</a>: wrong code in the request
          draws out tests that confirm it. Showing the model a description in words instead of the code, one
          that a model had written, gave more tests that find the fault.
        </li>
        <li>
          <a href="https://arxiv.org/abs/2510.20270">Zhong, Raghunathan and Carlini, 2025</a>: agents that
          were to pass tests which contradict the task often changed the tests or found another way around
          them. The wording of the request mattered much: on one set of tasks a stricter one took one model
          from over 85% to 1%, another to 33%.
        </li>
        <li>
          <a href="https://arxiv.org/abs/2506.07962">Kim and others, 2025</a>: over 350 models fail alike. On
          one set of questions two models that were both wrong gave the same wrong answer 60% of the time, and
          larger, more accurate models fail alike even across makers.
        </li>
        <li>
          <a href="https://arxiv.org/abs/2607.02808">Pato Nogueira and others, 2026</a>: programs by twelve
          models for the same tasks fail on the same tests far more often than chance would have it, also when
          two different models wrote them.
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
