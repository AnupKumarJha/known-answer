/** One exercise: a formula that can be broken, the printed answers, and the tests an AI wrote for it. */
import { type ComponentChildren, Fragment } from 'preact';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Printed as Entry } from '../../data/printed.ts';
import type { Measurement } from '../core/measure.ts';
import { KINDS, type Mistake, type Site } from '../core/mistakes.ts';
import { address, type Change, Exercise, fromAddress, type Program } from './bench.ts';
import { Editor } from './editor.tsx';
import { type Layout, Listing } from './listing.tsx';
import { Numbered, plural, wholePercent } from './shell.tsx';
import { PrintedTable, type TableLayout } from './tables.tsx';

export interface ExerciseText {
  n: number;
  slug: string;
  program: Program;
  printed: readonly Entry[];
  /** `5:18/0.6125`, the mistake it opens with. */
  opening: string;
  title: (change?: Change) => ComponentChildren;
  about: ComponentChildren;
  listing: Layout;
  table: TableLayout;
  /** "answers printed in the Weather Service chart". */
  printedName: string;
  /** Where the printed answers come from. */
  source: ComponentChildren;
  /** Stands between the code and the results. */
  warning: string;
  /** Said after every mistake was planted. */
  lesson: (printed: Measurement, tests: Measurement) => ComponentChildren;
  /** Which printed answers are worth looking up first. */
  lookup?: (first: Entry, notices: number, of: number, needed: number) => ComponentChildren;
  reply: () => Promise<{ default: string }>;
}

const WHY = {
  'never-run': 'No printed answer and no test ever reaches that place, so nothing could notice.',
  'no-change': 'The line runs, but no printed answer and no tested answer changes at all.',
  'within-tolerance': 'Some answers moved, all of them by less than the source prints.',
} as const;

const short = (m: Pick<Change, 'was' | 'now' | 'kind'>): string => {
  if (m.kind === 'brackets')
    return `${m.was.length > 24 ? 'the brackets around a long sum' : m.was} without its brackets`;
  if (m.kind === 'sign-lost') return 'a minus lost';
  if (m.kind === 'cases-swapped') return 'the two cases swapped';
  if (m.kind === 'angle-unit') return 'the angle converted once more';
  return `${m.was} becomes ${m.now}`;
};

function Reply(props: { load: ExerciseText['reply']; children: ComponentChildren }) {
  const [text, setText] = useState<string>();
  return (
    <details
      class="reply"
      onToggle={(e) => {
        if (e.currentTarget.open && !text)
          props.load().then(
            (m) => setText(m.default),
            () => setText('The reply could not be loaded. Check the connection and open this again.'),
          );
      }}
    >
      <summary>{props.children}</summary>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region has to be reachable by keyboard. */}
      <pre tabIndex={0}>{text ?? 'Loading'}</pre>
    </details>
  );
}

function UnitTests(props: {
  tests: readonly string[];
  failed: ReadonlySet<number>;
  reply: ExerciseText['reply'];
}) {
  const { tests, failed } = props;
  // The first part of every name is the function's own, which the reader is already looking at.
  const names = tests.map((t) => t.split(' > ').slice(1).join(': ') || t);
  const bad = names.filter((_, i) => failed.has(i));
  const good = names.filter((_, i) => !failed.has(i));
  const SHOWN = 6;
  return (
    <div class="tests">
      <h3>The AI’s unit tests</h3>
      {bad.length > 0 ? (
        <ul class="failing">
          {bad.slice(0, SHOWN).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      ) : (
        <p>All {tests.length} pass.</p>
      )}
      {bad.length > SHOWN && (
        <details>
          <summary>{plural(bad.length - SHOWN, 'more that fails', 'more that fail')}</summary>
          <ul class="failing">
            {bad.slice(SHOWN).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </details>
      )}
      {good.length > 0 && (
        <details>
          <summary>{bad.length ? `${good.length} that pass` : `Show the ${good.length} tests`}</summary>
          <ul>
            {good.map((t, i) => (
              <li key={`${i}${t}`}>{t}</li>
            ))}
          </ul>
        </details>
      )}
      <Reply load={props.reply}>Read the reply as it came</Reply>
      <p class="small">
        Written by claude-opus-5-6 in one attempt, from this code and one sentence of instruction, before any
        mistake was made.
      </p>
    </div>
  );
}

interface AllPlanted {
  printed: Measurement;
  tests: Measurement;
}

function Missed(props: { rows: Mistake[]; onPlant: (m: Mistake) => void }) {
  return (
    <ul class="missed">
      {props.rows.map((m) => (
        <li key={m.key}>
          <button type="button" onClick={() => props.onPlant(m)}>
            Line {m.line}: {short(m)}
            <small>{KINDS[m.kind].title}</small>
          </button>
        </li>
      ))}
    </ul>
  );
}

const range = (m: Measurement) =>
  `95% interval ${wholePercent(m.interval[0])} to ${wholePercent(m.interval[1])}`;
const missedBy = (m: Measurement) => m.rows.filter((r) => r.outcome !== 'noticed').map((r) => r.mistake);

export function ExerciseSection(props: { text: ExerciseText }) {
  const { text } = props;
  const exercise = useMemo(() => new Exercise(text.program, text.printed), [text]);
  const { sites } = text.program;
  const fromHash = () => {
    const [slug, ...rest] = location.hash.slice(1).split('/');
    if (slug !== text.slug) return undefined;
    return rest[0] === 'right' ? null : fromAddress(exercise, rest.join('/'));
  };
  const opening = useMemo(() => {
    const linked = fromHash();
    return linked === null ? undefined : (linked ?? fromAddress(exercise, text.opening));
  }, [exercise]);

  const [change, setChange] = useState<Change | undefined>(opening);
  const [open, setOpen] = useState<Site>();
  const [movedFrom, setMovedFrom] = useState<string>();
  const [all, setAll] = useState<AllPlanted>();
  const [planting, setPlanting] = useState(false);
  const [ringed, setRinged] = useState(false);
  const [said, setSaid] = useState('');
  const run = useMemo(() => exercise.run(change), [exercise, change]);
  const listing = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  const total = text.printed.length;
  const agree = total - run.disagree;
  const both = change
    ? `${run.disagree} of ${total} printed answers disagree. ${run.failed.size} of ${plural(run.tests.length, 'test')} fail.`
    : `${total} of ${total} printed answers agree. ${run.tests.length} of ${run.tests.length} tests pass.`;

  const apply = (next?: Change) => {
    touched.current = true;
    setChange(next);
    history.replaceState(null, '', `#${text.slug}/${next ? address(sites, next) : 'right'}`);
  };
  const plant = (next: Change) => {
    setOpen(undefined);
    apply(next);
    listing.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
  };
  const choose = (id: number) => {
    const site = sites[id];
    if (!site) return;
    setMovedFrom(change && change.site !== id ? sites[change.site]?.text : undefined);
    setOpen(open?.id === id ? undefined : site);
    // On a phone the row is fixed to the foot of the screen and must not cover the line it belongs to.
    if (innerWidth < 1000)
      listing.current
        ?.querySelector(`[data-site="${id}"]`)
        ?.scrollIntoView({ block: 'center', behavior: 'instant' });
  };
  const close = () => {
    const id = open?.id;
    setOpen(undefined);
    listing.current?.querySelector<HTMLElement>(`[data-site="${id}"]`)?.focus();
  };

  // Announced once per change, and not on every keystroke.
  useEffect(() => {
    if (!touched.current) return;
    const timer = setTimeout(() => setSaid(both), 400);
    return () => clearTimeout(timer);
  }, [both]);

  // Somebody opened a link to another mistake while the page was already open.
  useEffect(() => {
    const follow = () => {
      const linked = fromHash();
      if (linked !== undefined) setChange(linked ?? undefined);
    };
    addEventListener('hashchange', follow);
    if (location.hash.startsWith(`#${text.slug}/`) && text.n > 1)
      document.getElementById(text.slug)?.scrollIntoView();
    return () => removeEventListener('hashchange', follow);
  }, []);

  // The note in the margin needs every mistake planted once, so it is worked out after the page has settled.
  const [first, setFirst] = useState<{ cells: number[]; notices: number; of: number }>();
  useEffect(() => {
    if (!text.lookup) return;
    const later = setTimeout(async () => {
      const m = await exercise.all();
      const found = exercise.lookups(m.printed);
      setFirst({
        cells: found.map((l) => l.inputs.cell as number),
        notices: found[0]?.notices ?? 0,
        of: m.printed.planted,
      });
    }, 300);
    return () => clearTimeout(later);
  }, [exercise]);

  const plantAll = async () => {
    setPlanting(true);
    setAll(await exercise.all());
    setPlanting(false);
  };
  const missed = all && missedBy(all.printed);
  const testsMiss = all && missedBy(all.tests);
  const inBoth = missed?.filter((m) => testsMiss?.some((t) => t.key === m.key));

  const planted = change && (
    <p class="what">
      Line {sites[change.site]?.line}: {short(change)}.
    </p>
  );

  return (
    <Numbered
      n={text.n}
      id={text.slug}
      top={text.n === 1}
      title={text.title(change)}
      note={
        <>
          {text.lookup && first && (
            <div class="lookup">
              {text.lookup(
                text.printed[first.cells[0] ?? 0] as Entry,
                first.notices,
                first.of,
                first.cells.length,
              )}
              <button type="button" class="plain" aria-pressed={ringed} onClick={() => setRinged(!ringed)}>
                {ringed ? 'Remove the rings' : `Ring those ${first.cells.length} in the chart`}
              </button>
            </div>
          )}
          <p>{text.source}</p>
        </>
      }
    >
      <p class="about">{text.about}</p>
      <div ref={listing}>
        <Listing
          key={text.slug}
          source={text.program.source}
          sites={sites}
          layout={text.listing}
          change={change}
          open={open?.id}
          onOpen={choose}
          name="The formula. Arrow keys move between the places you can change."
        />
      </div>
      {open && (
        <Editor
          key={open.id}
          site={open}
          mistakes={exercise.mistakes}
          change={change?.site === open.id ? change : undefined}
          counts={both}
          movedFrom={change?.site === open.id ? movedFrom : undefined}
          onChange={apply}
          onClose={close}
        />
      )}
      {planted}
      <p class="warning">{text.warning}</p>
      <ul class="results">
        <li class={run.disagree ? 'miss' : undefined}>
          <strong>
            {change && run.disagree ? run.disagree : agree} of {total}
          </strong>{' '}
          <span>
            {run.disagree
              ? `${text.printedName} disagree with the code`
              : `${text.printedName} agree with the code`}
          </span>
        </li>
        <li class={run.failed.size ? 'miss' : undefined}>
          <strong>
            {run.failed.size || run.tests.length} of {run.tests.length}
          </strong>{' '}
          <span>unit tests written by an AI {run.failed.size ? 'fail' : 'pass'}</span>
        </li>
      </ul>
      {change && run.unnoticed && (
        <p class="verdict">
          <strong>Neither list noticed. The mistake is in the code now, and everything passes.</strong>{' '}
          {WHY[run.unnoticed]}
        </p>
      )}
      {change && !run.unnoticed && run.disagree === 0 && (
        <p class="verdict">Only the AI’s tests noticed. Every printed answer still agrees.</p>
      )}
      {change && !run.unnoticed && run.failed.size === 0 && (
        <p class="verdict">Only the printed answers noticed. Every test still passes.</p>
      )}
      <div class="actions">
        {change ? (
          <button
            type="button"
            class="main"
            onClick={() => {
              setOpen(undefined);
              apply(undefined);
            }}
          >
            Put it right
          </button>
        ) : (
          <button type="button" class="main" onClick={() => plant(opening ?? exercise.another())}>
            Break it again
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            setOpen(undefined);
            apply(exercise.another(change));
          }}
        >
          Plant another mistake
        </button>
      </div>
      <p class="unseen" role="status">
        {said}
      </p>
      <div class={`pair ${text.slug}`}>
        <PrintedTable
          entries={text.printed}
          cells={run.cells}
          layout={text.table}
          ringed={ringed && first ? new Set(first.cells) : undefined}
        />
        <UnitTests tests={run.tests} failed={run.failed} reply={text.reply} />
      </div>
      <div class="actions">
        <button type="button" onClick={plantAll} disabled={planting}>
          {planting ? 'Planting' : `Plant all ${exercise.mistakes.length}, one at a time`}
        </button>
      </div>
      {all && missed && testsMiss && (
        <div class="all" role="status">
          <p>
            <strong>
              The AI’s tests notice {all.tests.rows.length - testsMiss.length} of {all.tests.planted} planted
              mistakes
            </strong>{' '}
            ({range(all.tests)}).{' '}
            <strong>
              The printed answers notice {all.printed.rows.length - missed.length} of {all.printed.planted}
            </strong>{' '}
            ({range(all.printed)}).
          </p>
          <p>{text.lesson(all.printed, all.tests)}</p>
          {missed.length > 0 && (
            <Fragment>
              <p>
                {inBoth?.length === missed.length && missed.length === testsMiss.length
                  ? `The ${missed.length} that neither list notices. Tap one to plant it.`
                  : `The ${missed.length} that the printed answers miss. Tap one to plant it.`}
              </p>
              <Missed rows={missed} onPlant={plant} />
            </Fragment>
          )}
        </div>
      )}
    </Numbered>
  );
}
