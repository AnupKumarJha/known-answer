/** The 48 runs in which the mistake was there before the tests. Both rows are always shown together. */

import { cases } from 'virtual:mistake-first';
import { useState } from 'preact/hooks';
import { wilson } from '../core/numbers.ts';
import { type Score, score } from './first.ts';
import { spoken } from './listing.tsx';
import { inRepository, Printed, plural, wholePercent } from './shell.tsx';

type Case = (typeof cases)[number];

export const FORMULAS: Record<string, string> = {
  'wind-chill': 'Wind chill',
  'sea-depth': 'Depth of the sea',
  'kidney-egfr': 'Kidney filtration',
  'minnesota-peak-flow': 'Minnesota flood flow',
  'wisconsin-peak-flow': 'Wisconsin flood flow',
  'new-mexico-mean-flow': 'New Mexico mean flow',
};
const famous = cases.filter((c) => c.set === 'famous');
const obscure = cases.filter((c) => c.set === 'obscure');
const noticed = (of: Case[]) => of.filter((c) => c.noticed).length;
export const missedCases = cases.filter((c) => !c.noticed);
export const defending = missedCases.reduce((n, c) => n + c.defends, 0);
const named = (of: Case[]) => of.filter((c) => c.remark === 'names the planted mistake').length;

const interval = (of: Case[]) => {
  const [low, high] = wilson(noticed(of), of.length);
  return `95% interval ${wholePercent(low)} to ${wholePercent(high)}`;
};

/** One figure for each case, upside down where no test noticed. */
function Row(props: { title: string; of: Case[]; children: preact.ComponentChildren }) {
  return (
    <div class="arm">
      <h3>{props.title}</h3>
      <p>
        <strong class="big">
          {noticed(props.of)} of {props.of.length}
        </strong>{' '}
        noticed by the AI’s tests <span class="quiet">({interval(props.of)})</span>
      </p>
      <p class="figures" aria-hidden="true">
        {props.of.map((c, i) => (
          <Printed key={c.id} text={String(i + 1)} agrees={c.noticed} />
        ))}
      </p>
      <p>{props.children}</p>
    </div>
  );
}

export function BothRows() {
  return (
    <div class="arms">
      <Row title="Famous formulas" of={famous}>
        Wind chill, depth of the sea, kidney filtration. The model quoted the correct formulas from memory and
        wrote its tests from those, so they failed on the wrong code.
      </Row>
      <Row title="Formulas from recent US Geological Survey reports" of={obscure}>
        In the other {missedCases.length} cases, {defending} of its tests hold the wrong number in place: they
        would fail if somebody corrected the code.
      </Row>
    </div>
  );
}

export function InWords() {
  const quoted = missedCases.filter((c) => c.remark === 'names the planted mistake');
  return (
    <>
      <p>
        The replies also say things in words. In{' '}
        <strong>
          {named(cases)} of {cases.length}
        </strong>{' '}
        the model named the planted mistake in a comment or a test’s title, among them {quoted.length} of the{' '}
        {missedCases.length} that none of its tests noticed. There it doubted the very term that had been
        changed, and then wrote tests that keep it:
      </p>
      {quoted.map((c) => (
        <blockquote key={c.id}>
          <p>“{c.quote}”</p>
          <footer>
            {FORMULAS[c.formula]}, where {spoken(c.was)} had become {spoken(c.now)}; {c.defends} tests hold it
            in place
          </footer>
        </blockquote>
      ))}
      <p>
        Somebody who only runs the tests never sees such a sentence. Every function it was shown was wrong, so
        this says nothing about how often it doubts code that is right.{' '}
        <a href={inRepository('study/mistake-first/REMARKS.md')}>How the remarks were read</a>
      </p>
    </>
  );
}

function One(props: { item: Case; again?: Score; reply?: string; onOpen: () => void }) {
  const { item: c, again } = props;
  const same =
    again && again.notices === c.notices && again.defends === c.defends && again.doesNotSee === c.doesNotSee;
  return (
    <li class={c.noticed ? undefined : 'miss'}>
      <details onToggle={(e) => e.currentTarget.open && props.onOpen()}>
        <summary>
          <span class="which">{FORMULAS[c.formula]}</span>
          <span class="slip-text">
            <span>
              {c.kind === 'brackets'
                ? 'brackets left out'
                : c.kind === 'cases-swapped'
                  ? 'cases swapped'
                  : c.was}
            </span>
            {c.kind === 'brackets' || c.kind === 'cases-swapped' ? '' : ` became ${c.now}`}
          </span>
          <span class="tally">
            {c.noticed ? (
              `${c.notices} of ${c.tests} tests noticed`
            ) : (
              <strong>
                none of {c.tests} noticed, {c.defends} defend it
              </strong>
            )}
            {again && <span class="again">{same ? 'same again' : 'different this time'}</span>}
          </span>
        </summary>
        <dl class="lines">
          <dt>What the model was shown, line {c.line}</dt>
          <dd>
            <code class="was-wrong">{c.wrongLine}</code>
          </dd>
          <dt>What the source says</dt>
          <dd>
            <code>{c.rightLine}</code>
          </dd>
          {c.quote && (
            <>
              <dt>What it said in words</dt>
              <dd>“{c.quote}”</dd>
            </>
          )}
        </dl>
        <p class="small">The reply as it came:</p>
        {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region has to be reachable by keyboard. */}
        <pre tabIndex={0}>{props.reply ?? 'Loading'}</pre>
      </details>
    </li>
  );
}

type Loaded = typeof import('virtual:mistake-first/run');

export function AllCases() {
  const [loaded, setLoaded] = useState<Loaded>();
  const [scores, setScores] = useState<Map<string, Score>>();
  const [state, setState] = useState<'ready' | 'working' | 'failed'>('ready');

  const fetchAll = async () => {
    const module = loaded ?? (await import('virtual:mistake-first/run'));
    setLoaded(module);
    return module;
  };
  const again = async () => {
    setState('working');
    try {
      const m = await fetchAll();
      const next = new Map<string, Score>();
      for (const c of cases) {
        const [tests, wrong, right] = [m.tests[c.id], m.wrong[c.id], m.right[c.formula]];
        if (tests && wrong && right) next.set(c.id, score(tests, wrong, right));
        setScores(new Map(next));
        await new Promise((done) => setTimeout(done, 0));
      }
      setState('ready');
    } catch {
      setState('failed');
    }
  };
  const done = scores?.size ?? 0;
  const tests = [...(scores?.values() ?? [])].reduce((n, s) => n + s.tests, 0);
  const seen = [...(scores?.values() ?? [])].filter((s) => s.notices > 0).length;
  const found = cases.filter((c) => c.noticed);
  const rows = (of: Case[]) => (
    <ol class="cases48">
      {of.map((c) => (
        <One
          key={c.id}
          item={c}
          again={scores?.get(c.id)}
          reply={loaded?.replies[c.id]}
          onOpen={() => void fetchAll().catch(() => setState('failed'))}
        />
      ))}
    </ol>
  );

  return (
    <>
      <div class="actions">
        <button type="button" onClick={again} disabled={state === 'working'}>
          {state === 'working' ? `Running ${done} of ${cases.length}` : `Run all ${cases.length} again`}
        </button>
        <p role="status">
          {state === 'failed' && 'The 48 replies could not be loaded. Check the connection and press again.'}
          {state === 'ready' &&
            scores &&
            `${tests.toLocaleString('en')} tests ran here, on the wrong and on the correct code. ${seen} of ${plural(done, 'mistake')} noticed.`}
        </p>
      </div>
      {rows(missedCases)}
      <details>
        <summary>The {found.length} that its tests noticed</summary>
        {rows(found)}
      </details>
    </>
  );
}
