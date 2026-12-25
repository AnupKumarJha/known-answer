/** What every page has: the running head, the foot, and a few small pieces of type. */
import { type ComponentChildren, render } from 'preact';
import './styles.css';

export const REPOSITORY = 'https://github.com/AnupKumarJha/known-answer';
export const inRepository = (file: string) => `${REPOSITORY}/blob/main/${file}`;

const PAGES = [
  ['./', 'Exercises'],
  ['./proof', 'Proof'],
  ['./cases', 'Cases'],
  ['./study', 'Study'],
] as const;
export type PageName = (typeof PAGES)[number][1];

/** For a visitor who does not code. At most two lines on a phone 360 px wide, so that the formula stays in sight. */
export const PURPOSE = 'Check research code against published numbers, and see if a mistake would slip past.';

export const Head = ({ here }: { here: PageName }) => (
  <header class="head">
    <a class="name" href="./">
      Known Answer
    </a>
    {here === 'Exercises' && <p class="purpose">{PURPOSE}</p>}
    <nav aria-label="Pages">
      {PAGES.map(([to, name]) => (
        <a key={to} href={to} aria-current={name === here ? 'page' : undefined}>
          {name}
        </a>
      ))}
    </nav>
  </header>
);

export function mount(here: PageName, page: ComponentChildren) {
  render(
    <>
      <a class="skip" href="#main">
        Skip to the page
      </a>
      <Head here={here} />
      <main id="main" tabIndex={-1}>
        {page}
      </main>
      <footer class="foot">
        <p>
          Made by Anup Kumar Jha. Code written by Claude (Anthropic) in December 2026; no statistician or
          numerical analyst has reviewed it yet.
        </p>
        <p>
          <a href={inRepository('docs/PROVENANCE.md')}>How it was made</a>
          <a href={inRepository('docs/LIMITS.md')}>What it cannot tell you</a>
          <a href={REPOSITORY}>Source code</a>
          <a href={inRepository('LICENSE')}>Apache 2.0</a>
        </p>
      </footer>
    </>,
    document.getElementById('app') as HTMLElement,
  );
}

/** One exercise: its numeral and notes in the margin, its work beside them. */
export function Numbered(props: {
  n: number;
  id: string;
  title: ComponentChildren;
  note?: ComponentChildren;
  top?: boolean;
  children: ComponentChildren;
}) {
  const Heading = props.top ? 'h1' : 'h2';
  return (
    <section class="ex" id={props.id} aria-labelledby={`${props.id}-title`}>
      <div class="numeral" aria-hidden="true">
        {props.n}
      </div>
      <Heading class="title" id={`${props.id}-title`}>
        {props.title}
      </Heading>
      <div class="work">{props.children}</div>
      {props.note && <aside class="margin">{props.note}</aside>}
    </section>
  );
}

/** The minus of a printed book, for display only. */
export const minus = (text: string) => text.replace(/-(?=[\d.])/g, '−');

/** Shows an answer upright when it agrees and hanging upside down, struck through, when it does not. */
export function Printed(props: { text: string; agrees: boolean; wait?: number; pending?: boolean }) {
  const state = props.agrees ? 'up' : props.pending ? 'down' : 'down struck';
  return (
    <span class={`answer ${state}`} style={props.wait ? { '--wait': `${props.wait}ms` } : undefined}>
      <span>{minus(props.text)}</span>
    </span>
  );
}

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const wholePercent = (share: number) => `${Math.round(share * 100)}%`;
