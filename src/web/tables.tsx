/** The printed answers, laid out as their publications lay them out. An answer hangs upside down until the code agrees. */
import { useRef, useState } from 'preact/hooks';
import type { Printed as Entry } from '../../data/printed.ts';
import type { Value } from '../core/check.ts';
import type { CellAnswer } from './bench.ts';
import { minus, Printed } from './shell.tsx';

export interface TableLayout {
  caption: string;
  /** Headings across and down. A list of patients has only rows. */
  across: { title: string; labels: string[] };
  down: { title: string; labels: string[] };
  /** Said under the table for one answer: "15 °F, 30 mph". */
  where: (entry: Entry) => string;
  /** Said when the code agrees: "to the whole degree the chart prints". */
  precision: string;
  /** Digits shown of the code's own answer: one more than the source prints. */
  digits: number;
  /** Answers after the table proper, on lines of their own. */
  after?: string[];
}

export function codeSays(value: Value, digits: number): string {
  if (typeof value !== 'number') return value === 'refuses' ? 'no answer' : String(value);
  if (!Number.isFinite(value)) return 'infinity';
  const text = Math.abs(value) >= 1e7 ? value.toExponential(2) : value.toFixed(digits);
  return minus(text);
}

function sentence(entry: Entry, cell: CellAnswer, t: TableLayout): string {
  const place = t.where(entry);
  const code = codeSays(cell.code, t.digits);
  if (entry.expected === 'refuses')
    return `${place}: the source says not to calculate. The code gives ${code}.${cell.agrees ? ' They agree.' : ''}`;
  return `${place}: printed ${minus(entry.printed)}, the code says ${code}.${cell.agrees ? ` They agree, ${t.precision}.` : ''}`;
}

export function PrintedTable(props: {
  entries: readonly Entry[];
  cells: readonly CellAnswer[];
  layout: TableLayout;
  ringed?: ReadonlySet<number>;
}) {
  const { entries, cells, layout } = props;
  const wide = layout.across.labels.length;
  const inTable = layout.down.labels.length * wide;
  const [at, setAt] = useState(0);
  const [asked, setAsked] = useState(false);
  const table = useRef<HTMLTableElement>(null);
  const entry = entries[at] as Entry;
  const cell = cells[at] as CellAnswer;

  const choose = (i: number, focus = false) => {
    setAt(i);
    setAsked(true);
    if (focus) table.current?.querySelector<HTMLElement>(`[data-cell="${i}"]`)?.focus();
  };
  const key = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: wide, ArrowUp: -wide }[e.key];
    if (!step || at + step < 0 || at + step >= inTable) return;
    e.preventDefault();
    choose(at + step, true);
  };

  const answer = (i: number) => {
    const c = cells[i] as CellAnswer;
    const p = entries[i] as Entry;
    return (
      // biome-ignore lint/a11y/useKeyWithClickEvents: moving to a cell with the keyboard already chooses it.
      <td
        key={i}
        // biome-ignore lint/a11y/noNoninteractiveElementToInteractiveRole: a grid that arrow keys move through, as ARIA describes it.
        role="gridcell"
        data-cell={i}
        tabIndex={i === at ? 0 : -1}
        class={props.ringed?.has(i) ? 'ringed' : undefined}
        aria-selected={asked && i === at}
        aria-label={`${minus(p.printed)}${c.agrees ? '' : `, does not agree, code says ${codeSays(c.code, layout.digits)}`}`}
        onClick={() => choose(i)}
        onFocus={() => choose(i)}
      >
        <Printed text={p.printed} agrees={c.agrees} wait={(i % wide) * 12} />
      </td>
    );
  };

  return (
    <div class="printed">
      {/* biome-ignore lint/a11y/noNoninteractiveElementToInteractiveRole: as for its cells. */}
      <table role="grid" ref={table} class={`chart w${wide}`} onKeyDown={key}>
        <caption>{layout.caption}</caption>
        <thead>
          <tr>
            <th scope="col" class="corner">
              {layout.down.title}
            </th>
            {layout.across.labels.map((l) => (
              <th scope="col" key={l}>
                {minus(l)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {layout.down.labels.map((l, r) => (
            <tr key={l}>
              <th scope="row">{minus(l)}</th>
              {layout.across.labels.map((_, c) => answer(r * wide + c))}
            </tr>
          ))}
        </tbody>
      </table>
      <p class="axis">{layout.across.title}</p>
      {layout.after?.map((text, i) => {
        const c = cells[inTable + i] as CellAnswer;
        const p = entries[inTable + i] as Entry;
        return (
          <p class="after" key={text}>
            {text} <Printed text={p.printed} agrees={c.agrees} />
            {!c.agrees && (
              <span class="miss-text"> The code says {codeSays(c.code, layout.digits + 1)}.</span>
            )}
          </p>
        );
      })}
      <p class="asked">
        {asked ? sentence(entry, cell, layout) : 'Tap an answer to see what the code says there.'}
      </p>
    </div>
  );
}
