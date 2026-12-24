/** The row that opens under a chosen place: the realistic slips, and for a number a field to type any other. */
import { useEffect, useRef, useState } from 'preact/hooks';
import { KINDS, type Mistake, type Site } from '../core/mistakes.ts';
import { type Change, typed } from './bench.ts';
import { spoken } from './listing.tsx';

/** What a slip is called on its button. */
function named(m: Mistake, site: Site): string {
  if (m.kind === 'brackets') return 'Leave the brackets out';
  if (m.kind === 'sign-lost') return 'Lose the minus';
  if (m.kind === 'cases-swapped') return 'Swap the two cases';
  if (m.kind === 'angle-unit') return 'Convert the angle once more';
  return site.place === 'number' || site.place === 'math' ? m.now : `${m.now}  ${spoken(m.now)}`;
}

export function Editor(props: {
  site: Site;
  mistakes: readonly Mistake[];
  change?: Change;
  counts: string;
  movedFrom?: string;
  onChange: (change?: Change) => void;
  onClose: () => void;
}) {
  const { site, change } = props;
  const [text, setText] = useState(change?.now ?? site.text);
  const [problem, setProblem] = useState<string>();
  const box = useRef<HTMLDivElement>(null);
  const slips = props.mistakes.filter((m) => m.site === site.id);

  useEffect(() => {
    const slip =
      box.current?.querySelector<HTMLElement>('.slip[aria-pressed="true"]') ??
      box.current?.querySelector<HTMLElement>('.slip');
    slip?.focus({ preventScroll: true });
    // On a phone the slips stand in one row that scrolls sideways. The field stands above it and stays in sight.
    slip?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [site.id]);

  const type = (value: string) => {
    setText(value);
    const same = value.trim() !== '' && Number(value.trim().replaceAll('−', '-')) === Number(site.text);
    const next = typed(site, value);
    setProblem(
      same || next
        ? undefined
        : value.includes(',')
          ? 'Write the decimal with a point, not a comma.'
          : `That is not a number the code could hold. Try ${site.text}.`,
    );
    if (same) props.onChange(undefined);
    else if (next) props.onChange(slips.find((m) => m.now === next.now) ?? next);
  };

  const what =
    site.place === 'brackets' ? 'These brackets' : site.place === 'cases' ? 'This choice' : site.text;
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Escape is a shortcut for the Done button inside.
    <div
      class="editor"
      ref={box}
      onKeyDown={(e) => {
        if (e.key === 'Escape') props.onClose();
      }}
    >
      <div class="editor-head">
        <p>
          <strong>{what}</strong>
          {site.place === 'brackets' || site.place === 'cases' ? '' : `, line ${site.line}.`}
          {site.place === 'number'
            ? ' Type another number, or take a slip people make:'
            : ' It could become:'}
        </p>
        <button type="button" class="plain" onClick={props.onClose}>
          Done
        </button>
      </div>
      {props.movedFrom && <p class="note">One mistake at a time, so {props.movedFrom} is back as it was.</p>}
      {site.place === 'number' && (
        <label class="field">
          <span class="unseen">The number in line {site.line}</span>
          <input
            value={text}
            inputMode="decimal"
            autocomplete="off"
            spellcheck={false}
            aria-invalid={problem !== undefined}
            aria-describedby={problem ? 'no-number' : undefined}
            onInput={(e) => type(e.currentTarget.value)}
          />
        </label>
      )}
      <div class="slips">
        {slips.map((m) => (
          <button
            key={m.key}
            type="button"
            class="slip"
            aria-pressed={change?.now === m.now}
            title={KINDS[m.kind].title}
            onClick={() => {
              setText(m.now);
              setProblem(undefined);
              props.onChange(m);
            }}
          >
            {named(m, site)}
            {site.place === 'number' && <small>{KINDS[m.kind].title}</small>}
          </button>
        ))}
      </div>
      {problem && (
        <p class="note" id="no-number" role="alert">
          {problem}
        </p>
      )}
      <p class="counts">{props.counts}</p>
    </div>
  );
}
