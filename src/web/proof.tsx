/** Runs the project's own list of known answers in the visitor's browser and shows each one as it lands. */

import { report } from 'virtual:self-report';
import { useEffect, useRef, useState } from 'preact/hooks';
import { type Check, type Group, type Result, runAll, summarise } from '../core/check.ts';
import { instrument } from '../core/instrument.ts';
import { type Mistake, planMistakes } from '../core/mistakes.ts';
import { percent, shown } from '../core/say.ts';
import { BY_HAND, PROGRAM } from '../proof/by-hand.ts';
import { groups } from '../proof/checks.ts';
import { inRepository, minus, mount, Printed, plural, wholePercent } from './shell.tsx';
import { announce } from './totals.ts';

/** Long enough to see each answer turn, short enough that nobody waits. */
const PAUSE = 26;
const total = groups.reduce((n, g) => n + g.checks.length, 0);

/** Differences first, so that nobody has to look for them. */
const ordered: Group[] = groups.map((g) => ({
  ...g,
  checks: [...g.checks.filter((c) => c.knownDifference), ...g.checks.filter((c) => !c.knownDifference)],
}));
const numbers = new Map(ordered.flatMap((g) => g.checks).map((c, i) => [c.id, i + 1]));
const WORDS = {
  match: 'matches',
  differs: 'differs, and says why',
  fail: 'does not match',
  error: 'did not run',
};

function line(results: readonly Result[]): string {
  const s = summarise([...results]);
  const rest = [
    s.differs && `${s.differs} ${s.differs === 1 ? 'differs' : 'differ'}`,
    s.fail + s.error && `${s.fail + s.error} ${s.fail + s.error === 1 ? 'fails' : 'fail'}`,
  ].filter(Boolean);
  return `${s.total} of ${total} worked: ${s.match} match${rest.length ? `, ${rest.join(', ')}` : ''}.`;
}

/** 0.0000005, not 5e-7: not every reader of this page knows the short form. */
const plain = (n: number) => (n < 1e-12 ? String(n) : n.toFixed(14).replace(/\.?0+$/, ''));

function Row(props: { check: Check; result?: Result }) {
  const { check, result } = props;
  const printed = check.printed ?? String(check.expected);
  const ours =
    result &&
    (result.error ?? shown(result.actual, check.conversion ? undefined : check.printed, check.expected));
  const good = result?.verdict === 'match';
  return (
    <li class={`check ${result && !good ? 'differs' : ''}`} id={check.id}>
      <span class="no">{numbers.get(check.id)}</span>
      <p>
        {check.claim}.{result && !good && <strong class="outcome"> This one {WORDS[result.verdict]}.</strong>}
      </p>
      <dl class="values">
        <div>
          <dt>printed</dt>
          <dd>
            <Printed text={printed} agrees={good} pending={!result} />
          </dd>
        </div>
        <div>
          <dt>ours</dt>
          <dd>{ours === undefined ? '' : minus(ours)}</dd>
        </div>
      </dl>
      {result && !good && check.knownDifference && <p class="why">{check.knownDifference}</p>}
      <p class="where">
        <a href={check.source.url}>{check.source.title}</a>, {check.source.where}.{' '}
        {check.tolerance
          ? `May be off by ${plain(check.tolerance)} (${check.toleranceReason}).`
          : 'Must be exactly the same.'}
      </p>
    </li>
  );
}

/** One place of the small program: what a person wrote down, and what the engine found there. */
function byHand() {
  const places = new Map<number, Mistake[]>();
  for (const m of planMistakes(instrument(PROGRAM, 'drift.ts').sites))
    places.set(m.site, [...(places.get(m.site) ?? []), m]);
  const left = [...places.values()];
  const key = (list: readonly string[]) => [...list].sort().join('\n');
  return BY_HAND.map(([line, was, now]) => {
    const here = left.filter((p) => p[0]?.line === line && p[0].was === was);
    const same = here.find((p) => key(p.map((m) => m.now)) === key(now)) ?? here[0];
    if (same) left.splice(left.indexOf(same), 1);
    const engine = same?.map((m) => m.now) ?? [];
    return { line, was, hand: now, engine, agrees: key(engine) === key(now) };
  }).concat(
    left.map((p) => ({
      line: p[0]?.line ?? 0,
      was: p[0]?.was ?? '',
      hand: [],
      engine: p.map((m) => m.now),
      agrees: false,
    })),
  );
}

function ByHand() {
  const [rows] = useState(byHand);
  const listed = rows.reduce((n, r) => n + r.hand.length, 0);
  const wrong = rows.filter((r) => !r.agrees).length;
  return (
    <section class="group">
      <h2>Checked by hand, not against a publication</h2>
      <p>
        No publication lists the mistakes that can be made in a program. So a person’s list was typed first:
        all {listed} single mistakes for these five lines, before the engine had seen them.{' '}
        {wrong === 0 ? 'The engine finds the same ones and no others.' : `They differ at ${wrong} places.`}{' '}
        This is weaker evidence than the {total} above, so it is not counted with them.
      </p>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region has to be reachable by keyboard. */}
      <pre class="typed-program" tabIndex={0}>
        {PROGRAM.trim()}
      </pre>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: as above. */}
      <section class="wide" tabIndex={0} aria-label="The two lists beside each other">
        <table class="ruled">
          <thead>
            <tr>
              <th>Line</th>
              <th>Stands there</th>
              <th>Written by hand: can become</th>
              <th>Engine</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={`${r.line}${r.was}${r.hand[0]}`}>
                <td>{r.line}</td>
                <td>
                  <code>{r.was}</code>
                </td>
                <td>{r.hand.join(', ') || 'nothing'}</td>
                <td class={r.agrees ? undefined : 'outcome'}>
                  {r.agrees ? `the same ${r.hand.length}` : r.engine.join(', ') || 'nothing'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </section>
  );
}

/** What the tool says about itself: `npm run measure-self` writes the report, and the page only reads it. */
function OwnQuestion({ report: r }: { report: NonNullable<typeof report> }) {
  const { noticed, planted, interval } = r.mistakes;
  const reached = r.files.filter((f) => f.noticed > 0).sort((a, b) => b.noticed - a.noticed);
  const others = r.files.filter((f) => f.noticed === 0);
  const inOthers = others.reduce((sum, f) => sum + f.planted, 0);
  return (
    <section class="group">
      <h2>Would these checks notice a mistake in this tool?</h2>
      <p>
        Mostly not. We planted {planted.toLocaleString('en-GB')} mistakes in the tool’s own core. The
        published values notice {noticed.toLocaleString('en-GB')} of them, {percent(noticed, planted)} (95%
        interval {wholePercent(interval[0])} to {wholePercent(interval[1])}).
      </p>
      <p>
        They watch the statistics. For most of the rest, such as planting a mistake or questioning a source,
        there is nothing published to compare with, and it stands on unit tests that the same AI wrote.
      </p>
      <table class="ruled">
        <thead>
          <tr>
            <th scope="col">Part of the tool</th>
            <th scope="col">Planted</th>
            <th scope="col">Noticed</th>
          </tr>
        </thead>
        <tbody>
          {reached.map((f) => (
            <tr key={f.file}>
              <th scope="row">
                <code>{f.file.replace(/^.*\//, '')}</code>
              </th>
              <td>{f.planted.toLocaleString('en-GB')}</td>
              <td>{f.noticed.toLocaleString('en-GB')}</td>
            </tr>
          ))}
          {others.length > 0 && (
            <tr>
              <th scope="row">{plural(others.length, 'other file')}</th>
              <td>{inOthers.toLocaleString('en-GB')}</td>
              <td>0</td>
            </tr>
          )}
        </tbody>
      </table>
      <details>
        <summary>The paragraph that the tool writes about this</summary>
        <blockquote>
          <p>{r.paragraph}</p>
        </blockquote>
      </details>
      <p>
        <a href={inRepository('docs/self-report.json')}>The full report</a>
      </p>
    </section>
  );
}

function Proof() {
  const [results, setResults] = useState<ReadonlyMap<string, Result>>(new Map());
  const [working, setWorking] = useState(false);
  const run = useRef(0);

  const work = async () => {
    const mine = ++run.current;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const landed = new Map<string, Result>();
    setResults(landed);
    announce(document.documentElement);
    setWorking(true);
    const clock = () => performance.now();
    await runAll(
      ordered,
      async (r) => {
        if (mine !== run.current) return;
        landed.set(r.check.id, r);
        if (calm && landed.size < total) return;
        setResults(new Map(landed));
        await new Promise((done) => setTimeout(done, calm ? 0 : PAUSE));
      },
      clock,
    );
    if (mine !== run.current) return;
    announce(document.documentElement, [...landed.values()]);
    setWorking(false);
  };
  useEffect(() => void work(), []);

  const done = [...results.values()];
  const finished = done.length === total;
  const odd = done.filter((r) => r.verdict !== 'match');
  return (
    <div class="page">
      <h1 class="page-title">Does this tool get its own sums right?</h1>
      <p class="lead">
        Below are {total} numbers that other people published. Your browser is working each one out with the
        code of this tool. An answer turns the right way up when ours agrees with it.
      </p>
      <div class="actions">
        <p class="running">{line(done)}</p>
        <button type="button" onClick={work} disabled={working}>
          {working ? 'Working' : 'Work them all again'}
        </button>
      </div>
      {finished && odd.length > 0 && (
        <p>
          Why{' '}
          {odd.map((r, i) => (
            <span key={r.check.id}>
              {i > 0 && (i === odd.length - 1 ? ' and ' : ', ')}
              <a href={`#${r.check.id}`}>number {numbers.get(r.check.id)}</a>
            </span>
          ))}{' '}
          {odd.length === 1 ? 'differs' : 'differ'} is explained where{' '}
          {odd.length === 1 ? 'it stands' : 'they stand'}.
        </p>
      )}
      <p class="unseen" role="status">
        {finished ? line(done) : ''}
      </p>
      <ol class="contents" aria-label="All checks by number">
        {ordered.flatMap((g) =>
          g.checks.map((c) => {
            const r = results.get(c.id);
            const n = numbers.get(c.id);
            return (
              <li key={c.id}>
                <a href={`#${c.id}`} aria-label={`Check ${n}${r ? `, ${WORDS[r.verdict]}` : ''}`}>
                  <Printed text={String(n)} agrees={r?.verdict === 'match'} pending={!r} />
                </a>
              </li>
            );
          }),
        )}
      </ol>
      {ordered.map((g) => {
        const here = g.checks.flatMap((c) => results.get(c.id) ?? []);
        const s = summarise(here);
        return (
          <section class="group" key={g.id}>
            <div class="group-head">
              <h2>{g.title}</h2>
              <p>
                {s.match}&nbsp;of&nbsp;{g.checks.length}
              </p>
            </div>
            <p>{g.about}</p>
            <ol class="rows">
              {g.checks.map((c) => (
                <Row key={c.id} check={c} result={results.get(c.id)} />
              ))}
            </ol>
          </section>
        );
      })}
      <ByHand />
      {report && <OwnQuestion report={report} />}
      <section class="group">
        <h2>Run them yourself</h2>
        <p>
          The same list runs in the test suite and with <code>npm run proof</code> in a copy of{' '}
          <a href={inRepository('src/proof/checks.ts')}>the repository</a>. What each check rules out, and
          what none of them can show, is in <a href={inRepository('docs/VALIDATION.md')}>VALIDATION.md</a>.
        </p>
      </section>
    </div>
  );
}

mount('Proof', <Proof />);
