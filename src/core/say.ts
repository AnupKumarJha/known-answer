/**
 * Puts a measurement into words. Everything is built by filling blanks in fixed sentences, so the same report always
 * gives the same text and no sentence claims more than was measured.
 */
import type { Check, Group, Value } from './check.ts';
import type { Finding, RuleId } from './lint.ts';
import { countBy, type Measurement, type Outcome, type Row } from './measure.ts';
import { KINDS, type Kind } from './mistakes.ts';
import type { Interval } from './numbers.ts';
import { version } from './version.ts';

/** What came of reading mistakes that no check noticed. */
export interface Reading {
  drawn: number;
  cannotMatter: number;
  needsACheck: number;
  outOfScope: number;
}

/** The result of planting mistakes, as saved by `known-answer plant --out`. The Python file writes the same. */
export interface Report {
  format: 'known-answer/plant';
  version: 1;
  tool: string;
  language: 'typescript' | 'python';
  seed: number;
  checks: {
    total: number;
    match: number;
    differs: number;
    /** Titles of the publications the values come from. */
    outsideSources: string[];
    /** Values already known to differ from their source, and why. */
    differences: { check: string; why: string }[];
  };
  /** What the linter says must be repaired before the values count. Missing if the linter was not asked. */
  toFix?: { rule: RuleId; checks: string[]; saw: string }[];
  mistakes: {
    planned: number;
    planted: number;
    setAsideAsText: number;
    noticed: number;
    share: number;
    interval: Interval;
    confidence: number;
  };
  /** Places where at least one mistake was planted, and how many of them any check reaches. */
  places: { planted: number; reached: number };
  outcomes: Record<Outcome, number>;
  kinds: { kind: Kind; planted: number; noticed: number }[];
  files: { file: string; planted: number; noticed: number }[];
  /** Lines where at least one mistake went unnoticed, with their text. */
  lines: { file: string; line: number; text: string; planted: number; noticed: number }[];
  unnoticed: Unnoticed[];
  /** How many mistakes each check notices. */
  power: { check: string; notices: number }[];
  read: Reading;
}

export interface Unnoticed {
  key: string;
  file: string;
  line: number;
  kind: Kind;
  was: string;
  now: string;
  outcome: Exclude<Outcome, 'noticed'>;
}

export interface ReportFacts {
  groups: readonly Group[] | readonly { checks: readonly Omit<Check, 'run'>[] }[];
  measurement: Measurement;
  /** Ids of the checks that differ from their source for a stated reason. */
  differing?: readonly string[];
  language: Report['language'];
  seed: number;
  /** File name, as in the mistakes, to its text. */
  sources: Readonly<Record<string, string>>;
  findings?: readonly Finding[];
  read?: Reading;
}

const round4 = (x: number) => Math.round(x * 1e4) / 1e4;
const unread: Reading = { drawn: 0, cannotMatter: 0, needsACheck: 0, outOfScope: 0 };

/** Gathers a measurement and what is known about the checks into one report. */
export function makeReport(facts: ReportFacts): Report {
  const { measurement: m, differing = [], sources } = facts;
  const checks = facts.groups.flatMap((g) => g.checks as readonly Omit<Check, 'run'>[]);
  const outcomes: Report['outcomes'] = { noticed: 0, 'within-tolerance': 0, 'no-change': 0, 'never-run': 0 };
  const power = new Map(checks.map((c) => [c.id, 0]));
  const reached = new Map<number, boolean>();
  for (const row of m.rows) {
    outcomes[row.outcome]++;
    reached.set(row.mistake.site, row.outcome !== 'never-run');
    // A mistake that stops the code from loading is noticed by whichever check runs.
    const by = row.outcome === 'noticed' && row.noticedBy.length === 0 ? [...power.keys()] : row.noticedBy;
    for (const id of by) power.set(id, (power.get(id) ?? 0) + 1);
  }
  const text = (file: string, line: number) => (sources[file]?.split(/\r?\n/)[line - 1] ?? '').trim();
  const lines = countBy(m.rows, ({ file, line }) => JSON.stringify([file, line])).flatMap((c) => {
    const [file, line] = JSON.parse(c.label) as [string, number];
    return c.noticed < c.planted
      ? [{ file, line, text: text(file, line), planted: c.planted, noticed: c.noticed }]
      : [];
  });
  const byLine = (a: { file: string; line: number }, b: { file: string; line: number }) =>
    a.file === b.file ? a.line - b.line : a.file < b.file ? -1 : 1;
  const broken = new Set(
    (facts.findings ?? [])
      .filter((f) => ['no-outside-source', 'own-repository', 'ai-is-not-a-source'].includes(f.rule))
      .flatMap((f) => f.checks),
  );
  const outside = checks.filter((c) => !broken.has(c.id) && c.source.title.trim());
  return {
    format: 'known-answer/plant',
    version: 1,
    tool: version,
    language: facts.language,
    seed: facts.seed,
    checks: {
      total: checks.length,
      match: checks.length - differing.length,
      differs: differing.length,
      outsideSources: [...new Set(outside.map((c) => c.source.title))],
      differences: differing.map((check) => ({
        check,
        why: checks.find((c) => c.id === check)?.knownDifference ?? '',
      })),
    },
    toFix: facts.findings
      ?.filter((f) => f.level === 'fix')
      .map(({ rule, checks: ids, saw }) => ({ rule, checks: ids, saw })),
    mistakes: {
      planned: m.planned,
      planted: m.planted,
      setAsideAsText: m.setAsideAsText,
      noticed: outcomes.noticed,
      share: round4(m.share),
      interval: [round4(m.interval[0]), round4(m.interval[1])],
      confidence: 0.95,
    },
    places: { planted: reached.size, reached: [...reached.values()].filter(Boolean).length },
    outcomes,
    kinds: countBy(m.rows, (x) => x.kind).map(({ label, ...c }) => ({ kind: label as Kind, ...c })),
    files: countBy(m.rows, (x) => x.file).map(({ label, ...c }) => ({ file: label, ...c })),
    lines: lines.sort(byLine),
    unnoticed: m.rows.filter((r) => r.outcome !== 'noticed').map(unnoticed),
    power: [...power].map(([check, notices]) => ({ check, notices })),
    read: facts.read ?? unread,
  };
}

const unnoticed = ({ mistake: { key, file, line, kind, was, now }, outcome }: Row): Unnoticed => ({
  key,
  file,
  line,
  kind,
  was,
  now,
  outcome: outcome as Unnoticed['outcome'],
});

/** A share as a whole percentage that never rounds up to "all" or down to "none". */
export function percent(part: number, whole: number): string {
  const p = (100 * part) / whole;
  if (part > 0 && p < 1) return 'under 1%';
  return `${part < whole ? Math.min(99, Math.round(p)) : 100}%`;
}

const bound = (x: number) => `${Math.round(100 * x)}%`;

/** "2 checks", "1 check". */
export const count = (n: number, one: string, many = `${one}s`): string =>
  `${n.toLocaleString('en-GB')} ${n === 1 ? one : many}`;

/** "a", "a and b", "a, b and c". */
export const listed = (items: readonly (string | number)[]): string =>
  items.length < 2 ? String(items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;

/** "1 of 1 published value matches", "0 of 5 published values match". */
export const matching = (match: number, total: number): string =>
  `${match} of ${count(total, 'published value')} ${match === 1 || total === 1 ? 'matches' : 'match'}`;

/** The answer to print beside a published value: one digit more than the source gives. */
export function shown(answer: Value | undefined, printed: string | undefined, expected: Value): string {
  if (typeof answer !== 'number' || !Number.isFinite(answer)) return String(answer ?? 'nothing');
  const text = printed ?? String(expected);
  if (/e/i.test(text)) return String(Number(answer.toPrecision(8)));
  const decimals = Math.min(15, (text.match(/\.([\d\s]*)/)?.[1]?.replace(/\s/g, '').length ?? 0) + 1);
  const fixed = answer.toFixed(decimals);
  return Math.abs(answer) >= 1e15 || (Number(fixed) === 0 && answer !== 0)
    ? String(Number(answer.toPrecision(3)))
    : fixed;
}

const DIGITS: [Kind, string][] = [
  ['digit-swap', 'swapped'],
  ['digit-drop', 'dropped'],
  ['digit-double', 'doubled'],
];
const WRONG: [Kind[], string][] = [
  [['arithmetic', 'sign-lost', 'exponent-sign'], 'signs'],
  [['boundary', 'direction'], 'comparisons'],
  [['unit-factor', 'angle-unit'], 'unit factors'],
];

/** The kinds that were planted, in a few words. The report's table has them all. */
function slips(kinds: Report['kinds']): string {
  const left = new Set(kinds.map((k) => k.kind));
  const take = (kind: Kind) => left.delete(kind);
  const digits = DIGITS.filter(([kind]) => take(kind)).map(([, word]) => word);
  const wrong = WRONG.filter(([of]) => of.filter(take).length > 0).map(([, word]) => word);
  const parts = [
    digits.length > 0 && `${listed(digits)} digits`,
    take('decimal-slip') && 'slipped decimal points',
    take('brackets') && 'lost brackets',
    wrong.length > 0 && `wrong ${listed(wrong)}`,
  ].filter(Boolean);
  if (parts.length === 0) return listed([...left].map((k) => KINDS[k].title));
  return parts.join(', ') + (left.size > 0 ? ', and other slips' : '');
}

const ids = (checks: readonly string[]) =>
  checks.length > 3 ? `${checks.slice(0, 3).join(', ')} and ${checks.length - 3} more` : listed(checks);

function whereUnnoticed(report: Report): string {
  const { lines, unnoticed: missed } = report;
  if (missed.length === 0) return '';
  const files = new Set(lines.map((l) => l.file)).size;
  if (files === 1 && report.files.length === 1 && lines.length <= 5)
    return `Mistakes on ${lines.length === 1 ? 'line' : 'lines'} ${listed(lines.map((l) => l.line))} can go unnoticed; the report lists them.`;
  return `The ${count(missed.length, 'mistake')} that went unnoticed ${missed.length === 1 ? 'is' : 'are'} on ${count(lines.length, 'line')} of ${count(files, 'file')}; the report lists them.`;
}

/** What was found by reading unnoticed mistakes, or that nobody read any. */
export function readingSentence(read: Reading, missed: number): string {
  if (missed === 0) return '';
  if (read.drawn === 0) return 'None of the unnoticed mistakes were read.';
  const parts = [
    read.cannotMatter && `${read.cannotMatter} can never change an answer`,
    read.needsACheck && `${read.needsACheck} ${read.needsACheck === 1 ? 'needs' : 'need'} another check`,
    read.outOfScope && `${read.outOfScope} ${read.outOfScope === 1 ? 'is' : 'are'} out of scope`,
  ].filter(Boolean) as string[];
  const pending = read.drawn - read.cannotMatter - read.needsACheck - read.outOfScope;
  if (pending > 0) parts.push(`${pending} ${pending === 1 ? 'has' : 'have'} no finding yet`);
  return `${read.drawn} of the ${count(missed, 'unnoticed mistake')} were read: ${parts.join(', ')}.`;
}

/** The paragraph for a paper, a README or a reviewer. It ends by saying what it does not show. */
export function paragraph(report: Report): string {
  const { checks, mistakes, places, seed, toFix = [] } = report;
  const one = checks.total === 1;
  const sources = checks.outsideSources;
  const named =
    sources.length > 6
      ? `${sources.slice(0, 6).join('; ')}; and ${sources.length - 6} more`
      : sources.join('; ');
  const without = new Set(
    toFix
      .filter((f) => ['no-outside-source', 'own-repository', 'ai-is-not-a-source'].includes(f.rule))
      .flatMap((f) => f.checks),
  ).size;
  const outside = Math.max(0, checks.total - without);
  const out: string[] = [];
  out.push(
    outside > 0 && sources.length > 0
      ? `We compared the code with ${count(outside, 'value')} published outside this project (${named}).`
      : `We compared the code with ${count(checks.total, 'value')}, none of which has a source outside this project.`,
  );
  if (places.reached * 2 < places.planted)
    out.push(
      `The checks reach fewer than half of the places where a mistake could be planted: ${places.reached.toLocaleString('en-GB')} of ${places.planted.toLocaleString('en-GB')}.`,
    );
  if (outside > 0 && without > 0)
    out.push(`${count(without, 'more check has', 'more checks have')} no outside source.`);
  if (checks.differs === 0)
    out.push(
      one
        ? 'It agreed within the stated tolerance.'
        : `All ${checks.total} agreed within their stated tolerances.`,
    );
  else
    out.push(
      `${checks.match} of ${checks.total} agreed within their stated tolerances. ${checks.differs} ${checks.differs === 1 ? 'differs' : 'differ'} for a stated reason: ${checks.differences.map((d) => `${d.check} (“${d.why.replace(/\s+/g, ' ').trim()}”)`).join('; ')}.`,
    );
  const others = toFix.filter(
    (f) => !['no-outside-source', 'own-repository', 'ai-is-not-a-source'].includes(f.rule),
  );
  if (others.length > 0)
    out.push(
      `The linter found ${count(others.length, 'problem')} to fix in the list: ${others.map((f) => `${f.rule} (${ids(f.checks)})`).join('; ')}.`,
    );
  const drawn =
    mistakes.planted < mistakes.planned
      ? `, drawn at random from ${mistakes.planned.toLocaleString('en-GB')}`
      : '';
  out.push(
    `To see whether ${one ? 'this check' : 'these checks'} would notice a mistake, we planted ${count(mistakes.planted, 'single mistake')}${drawn} in ${count(report.files.length, 'file')}, one at a time: ${slips(report.kinds)}.`,
    `The ${one ? 'check' : 'checks'} noticed ${mistakes.noticed.toLocaleString('en-GB')} of ${mistakes.planted.toLocaleString('en-GB')} (${percent(mistakes.noticed, mistakes.planted)}; 95% interval ${bound(mistakes.interval[0])} to ${bound(mistakes.interval[1])}).`,
    whereUnnoticed(report),
    readingSentence(report.read, report.unnoticed.length),
    'This describes what the checks would notice. It does not show that the code is right.',
    `Known Answer ${report.tool}, seed ${seed}.`,
  );
  return out.filter(Boolean).join(' ');
}

/** Source text inside a Markdown table. */
function codeCell(text: string): string {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((t) => t.length));
  const fence = '`'.repeat(longest + 1);
  const pad = longest > 0 ? ' ' : '';
  return `${fence}${pad}${text.replaceAll('|', '\\|') || ' '}${pad}${fence}`;
}

/** The paragraph with its tables, for a README or a pull request. */
export function markdown(report: Report): string {
  const m = report.mistakes;
  const table = (head: string[], rows: (string | number)[][]) =>
    rows.length === 0
      ? ''
      : [head, head.map((_, i) => (i === 0 ? '---' : '---:')), ...rows]
          .map((r) => `| ${r.join(' | ')} |`)
          .join('\n');
  const lines = report.lines.map((l) => [
    `${l.file.replaceAll('|', '\\|')} line ${l.line}: ${codeCell(l.text)}`,
    l.planted - l.noticed,
    l.planted,
  ]);
  return `${[
    '## What the checks would notice',
    paragraph(report),
    table(
      ['Outcome', 'Mistakes planted'],
      [
        ['Noticed', report.outcomes.noticed],
        ['An answer moved, but stayed inside every tolerance', report.outcomes['within-tolerance']],
        ['The line ran and no answer changed', report.outcomes['no-change']],
        ['No check reaches the place', report.outcomes['never-run']],
        ['All', m.planted],
      ],
    ),
    lines.length ? '### Where a mistake would go unnoticed' : '',
    table(['Line', 'Unnoticed', 'Planted'], lines),
    '### By kind of mistake',
    table(
      ['Kind', 'Planted', 'Noticed'],
      report.kinds.map((k) => [`${KINDS[k.kind].title}`, k.planted, k.noticed]),
    ),
  ]
    .filter(Boolean)
    .join('\n\n')}\n`;
}
