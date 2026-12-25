/** Other tools' lists of known answers. Complete with none of them, with one, and with nine. */

import { cases } from 'virtual:cases';
import { useRef, useState } from 'preact/hooks';
import type { CaseRow, FromWorker } from './case-worker.ts';
import { inRepository, minus, mount, plural } from './shell.tsx';

type Case = (typeof cases)[number];
interface Outcome {
  state: 'working' | 'done' | 'stopped' | 'no-load' | 'no-list' | 'too-long';
  rows: CaseRow[];
  of: number;
}

const LIMIT = 60_000;
const PROBLEM: Partial<Record<Outcome['state'], string>> = {
  'no-load': 'This case could not be loaded. It needs a connection the first time.',
  'no-list': 'This file has no list of known answers in it.',
  'too-long': 'Stopped after a minute.',
  stopped: 'Stopped.',
};

const count = (rows: readonly CaseRow[]) => {
  const of = (...v: string[]) => rows.filter((r) => v.includes(r.verdict)).length;
  return { match: of('match'), differs: of('differs'), fail: of('fail', 'error') };
};
const tally = (rows: readonly CaseRow[]) => {
  const c = count(rows);
  return `${c.match} of ${rows.length} match, ${c.differs} ${c.differs === 1 ? 'differs' : 'differ'}, ${c.fail} ${c.fail === 1 ? 'fails' : 'fail'}`;
};
const size = (bytes: number) =>
  bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1000))} KB` : `${(bytes / 1e6).toFixed(1)} MB`;

/** Runs one case in a worker of its own, so that a list that never ends can be ended. */
function runCase(slug: string, show: (o: Outcome) => void, signal: AbortSignal): Promise<void> {
  return new Promise((finish) => {
    const worker = new Worker(new URL('./case-worker.ts', import.meta.url), { type: 'module' });
    const rows: CaseRow[] = [];
    let of = 0;
    const end = (state: Outcome['state']) => {
      clearTimeout(timer);
      signal.removeEventListener('abort', stop);
      worker.terminate();
      show({ state, rows: [...rows], of });
      finish();
    };
    const stop = () => end('stopped');
    const timer = setTimeout(() => end('too-long'), LIMIT);
    signal.addEventListener('abort', stop);
    worker.onerror = () => end('no-load');
    worker.onmessage = ({ data }: MessageEvent<FromWorker>) => {
      if (data.kind !== 'row') return end(data.kind);
      rows.push(data.row);
      of = data.of;
      show({ state: 'working', rows: [...rows], of });
    };
    show({ state: 'working', rows, of });
    worker.postMessage(new URL(`./case-files/${slug}/proof.js`, document.baseURI).href);
  });
}

function Results(props: { rows: readonly CaseRow[] }) {
  const odd = props.rows.filter((r) => r.verdict !== 'match');
  const good = props.rows.filter((r) => r.verdict === 'match');
  const item = (r: CaseRow) => (
    <li key={r.id}>
      {r.claim}
      {r.verdict !== 'match' && (
        <strong class="outcome">
          {' '}
          {r.verdict === 'differs'
            ? 'Differs, and says why.'
            : r.verdict === 'fail'
              ? 'Fails.'
              : 'Did not run.'}
        </strong>
      )}
      <br />
      <span class="quiet">
        printed {minus(r.printed)}, theirs {minus(r.ours)}. <a href={r.source.url}>{r.source.title}</a>,{' '}
        {r.source.where}
      </span>
      {r.why && r.verdict !== 'match' && <p class="why">{r.why}</p>}
    </li>
  );
  return (
    <>
      {odd.length > 0 && <ul class="rows">{odd.map(item)}</ul>}
      {good.length > 0 && (
        <details>
          <summary>{plural(good.length, 'that matches', 'that match')}</summary>
          <ul class="rows">{good.map(item)}</ul>
        </details>
      )}
    </>
  );
}

function OneCase(props: { item: Case; outcome?: Outcome; busy: boolean; onRun: () => void }) {
  const { item: c, outcome: o } = props;
  return (
    <li class="case">
      <h2>{c.name}</h2>
      <p>{c.line}</p>
      <p class="links">
        <a href={c.site}>Open the tool</a>
        <a href={c.commit ? `${c.repo}/tree/${c.commit}` : c.repo}>Its code</a>
        {c.licence && <span class="quiet">{c.licence}</span>}
      </p>
      <div class="actions">
        <button
          type="button"
          onClick={props.onRun}
          disabled={props.busy}
          aria-label={`Run the list of ${c.name}`}
        >
          {o?.state === 'working' ? 'Running' : `Run its list${c.bytes ? ` (${size(c.bytes)})` : ''}`}
        </button>
        <p role="status">
          {o?.state === 'working' && (o.of ? `${o.rows.length} of ${o.of} worked` : 'Loading')}
          {o && o.state !== 'working' && o.rows.length > 0 && <strong>{tally(o.rows)}. </strong>}
          {o && PROBLEM[o.state]}
        </p>
      </div>
      {o && o.state !== 'working' && <Results rows={o.rows} />}
    </li>
  );
}

function CaseList() {
  const [outcomes, setOutcomes] = useState<ReadonlyMap<string, Outcome>>(new Map());
  const [running, setRunning] = useState<'one' | 'all'>();
  const stop = useRef<AbortController>(undefined);

  const run = async (which: readonly Case[]) => {
    const control = new AbortController();
    stop.current = control;
    setRunning(which.length > 1 ? 'all' : 'one');
    for (const c of which) {
      if (control.signal.aborted) break;
      await runCase(c.slug, (o) => setOutcomes((now) => new Map(now).set(c.slug, o)), control.signal);
    }
    setRunning(undefined);
  };
  const ran = [...outcomes.values()].filter((o) => o.state !== 'working' && o.rows.length > 0);

  return (
    <>
      {cases.length > 1 && (
        <div class="actions">
          <button
            type="button"
            class="main"
            disabled={running === 'one'}
            onClick={() => (running ? stop.current?.abort() : run(cases))}
          >
            {running === 'all' ? 'Stop' : `Run all ${cases.length}, one after another`}
          </button>
          <p role="status">
            {ran.length > 0 && (
              <strong>
                {plural(ran.length, 'list')} run: {tally(ran.flatMap((o) => o.rows))}.
              </strong>
            )}
          </p>
        </div>
      )}
      <ul class="rows">
        {cases.map((c) => (
          <OneCase
            key={c.slug}
            item={c}
            outcome={outcomes.get(c.slug)}
            busy={running !== undefined}
            onRun={() => run([c])}
          />
        ))}
      </ul>
    </>
  );
}

const EXAMPLE = `{
  "id": "nws-0-15",
  "claim": "At 0 °F and a 15 mph wind the wind chill is -19 °F",
  "source": {
    "title": "NWS Wind Chill Chart",
    "where": "text beside the chart",
    "url": "https://www.weather.gov/safety/cold-wind-chill-chart"
  },
  "printed": "-19",
  "expected": -19,
  "tolerance": 0.5,
  "toleranceReason": "the chart prints whole degrees",
  "run": { "js": "wind.js#windChill", "args": [0, 15] }
}`;

mount(
  'Cases',
  <div class="page with-margin">
    <h1 class="page-title">Other tools, and the answers they are held to</h1>
    <p class="lead">
      {cases.length === 0
        ? 'Known Answer was made together with nine other tools, by one author with AI coding assistants, in December 2026. Each keeps its own list of published values, in one shared format, so that anybody can run any of them.'
        : 'These tools were made by the author of this one, with AI coding assistants, in December 2026. Their pages say which. Each keeps its own list of published values, in one shared format. Run any of them here: the list and the code are theirs, and the rule that decides whether an answer agrees is ours.'}
    </p>
    <aside class="margin">
      <p>
        Each list is a separate work under the licence of its own project. It runs apart from this page, in
        your browser. <a href={inRepository('cases/README.md')}>How a case is added</a>
      </p>
    </aside>
    {cases.length === 0 ? (
      <div class="empty">
        <p>
          No cases yet. They are added here as each tool is released. Until then,{' '}
          <a href="./proof">the Proof page</a> runs this tool’s own list.
        </p>
      </div>
    ) : (
      <CaseList />
    )}
    <section class="group">
      <h2>One known answer, written down</h2>
      <p>
        This is all it takes: a sentence that anybody can follow, where the number is printed, how far off the
        code may be and why, and what to run.
      </p>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region has to be reachable by keyboard. */}
      <pre class="format" tabIndex={0}>
        {EXAMPLE}
      </pre>
      <p>
        <a href="./#your-code">Make a list for your own code</a>
      </p>
    </section>
  </div>,
);
