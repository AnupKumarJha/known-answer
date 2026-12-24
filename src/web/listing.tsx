/** The formula, set as a worked example. Every number and sign that can be changed is a button. */
import { useMemo, useRef, useState } from 'preact/hooks';
import type { Site } from '../core/mistakes.ts';
import type { Change } from './bench.ts';

export interface Layout {
  /** Source text before which a long line is broken by hand, as a book breaks an equation. */
  breaks: readonly { before: string; on: 'phone' | 'always' }[];
}

type Piece = { text: string; site?: Site; closes?: Site };
interface Segment {
  pieces: Piece[];
  start?: 'phone' | 'always';
}
interface Line {
  number: number;
  indent: number;
  segments: Segment[];
}

/** Cuts the body of the function into lines, segments and places. */
function typeset(source: string, sites: readonly Site[], layout: Layout): Line[] {
  const opens = new Map<number, { site: Site; end: number }>();
  const closes = new Map<number, Site>();
  for (const site of sites) {
    // Two brackets are one place: the first is the button, the second only shows what it belongs to.
    if (site.place === 'brackets') closes.set(site.end - 1, site);
    opens.set(site.start, { site, end: site.place === 'brackets' ? site.start + 1 : site.end });
  }
  const breakAt = new Map(layout.breaks.map((b) => [source.indexOf(b.before), b.on]));
  const lines: Line[] = [];
  let offset = 0;
  source.split('\n').forEach((text, i) => {
    const from = offset;
    offset += text.length + 1;
    const body = text.trim();
    // The comment, the signature and the closing brace are the same in every exercise and say nothing here.
    if (!body || body.startsWith('/**') || body.startsWith('export function') || text === '}') return;
    const line: Line = { number: i + 1, indent: 0, segments: [{ pieces: [] }] };
    let at = from + text.length - text.trimStart().length;
    let plain = '';
    const flush = () => {
      if (plain) line.segments.at(-1)?.pieces.push({ text: plain });
      plain = '';
    };
    while (at < from + text.length) {
      const start = breakAt.get(at);
      if (start) {
        plain = plain.trimEnd() + (start === 'phone' ? ' ' : '');
        flush();
        line.segments.push({ pieces: [], start });
      }
      const open = opens.get(at);
      const close = closes.get(at);
      if (open) {
        flush();
        line.segments.at(-1)?.pieces.push({ text: source.slice(at, open.end), site: open.site });
        at = open.end;
      } else if (close) {
        flush();
        line.segments.at(-1)?.pieces.push({ text: ')', closes: close });
        at++;
      } else plain += source[at++];
    }
    flush();
    lines.push(line);
  });
  return lines;
}

/** A break for phones only belongs to the line that a wide screen shows, so it goes inside it. */
function grouped(segments: Segment[]): Segment[][] {
  const groups: Segment[][] = [];
  for (const s of segments) {
    if (s.start === 'phone') groups.at(-1)?.push(s);
    else groups.push([s]);
  }
  return groups;
}

/** What a changed place looks like in the line. */
function shown(site: Site, change: Change): { text: string; gone?: boolean } {
  switch (site.place) {
    case 'brackets':
    case 'minus':
      return { text: site.text[0] ?? '', gone: true };
    case 'cases':
      return { text: '? swapped' };
    case 'angle-in':
    case 'angle-out':
      return { text: `${site.text} π/180` };
    default:
      return { text: change.now };
  }
}

const SPOKEN: Record<string, string> = {
  '+': 'plus',
  '-': 'minus',
  '*': 'times',
  '/': 'divided by',
  '**': 'to the power',
  '<': 'less than',
  '<=': 'at most',
  '>': 'more than',
  '>=': 'at least',
  '||': 'or',
  '&&': 'and',
  '?': 'the choice between two cases',
};
export const spoken = (text: string) => SPOKEN[text] ?? text;

function label(site: Site, change?: Change): string {
  const what = site.place === 'brackets' ? 'brackets' : spoken(site.text);
  return change
    ? `line ${site.line}, ${what}, changed to ${spoken(change.now)}`
    : `line ${site.line}, ${what}`;
}

/** How far from a place a tap may land and still mean it. Signs are narrow, fingers are not. */
const REACH = 30;

export function Listing(props: {
  source: string;
  sites: readonly Site[];
  layout: Layout;
  change?: Change;
  open?: number;
  onOpen: (site: number) => void;
  name: string;
}) {
  const lines = useMemo(
    () => typeset(props.source, props.sites, props.layout),
    [props.source, props.sites, props.layout],
  );
  const box = useRef<HTMLDivElement>(null);
  const order = useMemo(
    () =>
      lines.flatMap((l) => l.segments.flatMap((s) => s.pieces.flatMap((p) => (p.site ? [p.site.id] : [])))),
    [lines],
  );
  const [current, setCurrent] = useState(props.change?.site ?? order[0]);

  const move = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const i = order.indexOf(current as number);
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? order.length - 1 : step ? i + step : undefined;
    if (to === undefined || order[to] === undefined) return;
    e.preventDefault();
    setCurrent(order[to]);
    box.current?.querySelector<HTMLElement>(`button[data-site="${order[to]}"]`)?.focus();
  };

  const nearest = (e: MouseEvent) => {
    const on = e.target as HTMLElement;
    if (on.closest('button')) return;
    const closing = on.closest<HTMLElement>('.closing');
    if (closing) return props.onOpen(Number(closing.dataset.site));
    let best: { site: number; far: number } | undefined;
    for (const b of box.current?.querySelectorAll<HTMLElement>('button') ?? []) {
      const r = b.getBoundingClientRect();
      const far = Math.hypot(
        Math.max(r.left - e.clientX, 0, e.clientX - r.right),
        Math.max(r.top - e.clientY, 0, e.clientY - r.bottom),
      );
      if (far <= REACH && far < (best?.far ?? Number.POSITIVE_INFINITY))
        best = { site: Number(b.dataset.site), far };
    }
    if (best) props.onOpen(best.site);
  };

  const piece = (p: Piece, i: number) => {
    const site = p.site ?? p.closes;
    if (!site) return p.text;
    const change = props.change?.site === site.id ? props.change : undefined;
    const look = change ? shown(site, change) : { text: p.text };
    const cls = `place${change ? ' wrong' : ''}${look.gone ? ' gone' : ''}${site.place === 'brackets' || site.place === 'minus' ? ' hugs' : ''}${props.open === site.id ? ' open' : ''}`;
    if (p.closes)
      return (
        <span key={i} class={`${cls} closing`} data-site={site.id}>
          )
        </span>
      );
    return (
      <button
        key={i}
        type="button"
        class={cls}
        data-site={site.id}
        tabIndex={site.id === current ? 0 : -1}
        aria-label={label(site, change)}
        aria-expanded={props.open === site.id}
        onFocus={() => setCurrent(site.id)}
        onClick={() => props.onOpen(site.id)}
      >
        {look.text}
      </button>
    );
  };

  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for a form; this is a line of text with places in it.
    <div class="listing" ref={box} role="group" aria-label={props.name} onKeyDown={move} onClick={nearest}>
      {lines.map((line) => (
        <div class="line" key={line.number}>
          <span class="ln" aria-hidden="true">
            {line.number}
          </span>
          <span class="code">
            {grouped(line.segments).map(([first, ...rest], i) => (
              <span key={i} class={first?.start ? `seg ${first.start}` : undefined}>
                {first?.pieces.map(piece)}
                {rest.map((s, j) => (
                  <span key={j} class="seg phone">
                    {s.pieces.map(piece)}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}
