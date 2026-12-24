/** Turns results into lines for a terminal. No colour, so that nothing depends on it. */
import type { Finding, LintReport } from '../core/lint.ts';
import { readList } from '../core/list.ts';
import { KINDS } from '../core/mistakes.ts';
import type { Lookup } from '../core/next.ts';
import { count, listed, matching, percent, type Report, readingSentence, shown } from '../core/say.ts';
import type { Advice } from './advise.ts';
import { readJson } from './files.ts';
import { interpreter } from './python.ts';
import type { CheckResult } from './results.ts';
import { Unusable } from './unusable.ts';

/** Lines of code listed at most in the text. The JSON report has them all. */
const MOST_LINES = 12;

const pad = (text: string, width: number) => text + ' '.repeat(Math.max(0, width - [...text].length));
const cut = (text: string, width: number) =>
  [...text].length > width ? `${[...text].slice(0, width - 3).join('')}...` : text;

/** One more than the longest verdict, "differs". */
const VERDICT = 8;

/** How far a differing answer is from the source, and how far it may be. */
const gap = (r: CheckResult) =>
  `off by ${Number((r.difference as number).toPrecision(3))}${r.unit ? ` ${r.unit}` : ''}, and ${r.tolerance ?? 0} is allowed.`;

/** The result of every check, group by group. */
export function printRun(groups: { title: string; results: CheckResult[] }[]): string {
  const all = groups.flatMap((g) => g.results);
  const width = Math.min(90, Math.max(...all.map((r) => [...r.claim].length)));
  const out: string[] = [];
  for (const g of groups) {
    out.push(g.title);
    for (const r of g.results) {
      const word = r.verdict === 'fail' ? 'FAIL' : r.verdict === 'error' ? 'ERROR' : r.verdict;
      const printed = r.printed ?? r.expected;
      const says =
        r.verdict === 'error'
          ? r.error
          : `printed ${printed}, code ${shown(r.actual, r.conversion ? undefined : r.printed, r.expected)}`;
      out.push(`  ${pad(word, VERDICT)}${pad(r.claim, width)}  ${says}`);
      const notes = [
        ...(r.conversion && r.verdict !== 'error' ? [`compared with ${r.expected}: ${r.conversion}`] : []),
        ...(r.verdict === 'fail'
          ? [
              `${typeof r.difference === 'number' ? `${gap(r)} ` : ''}Source: ${r.source.title}, ${r.source.where}`,
              ...(r.codeGives === undefined
                ? []
                : [`The stated reason explains an answer of ${r.codeGives}, not this one.`]),
            ]
          : []),
        ...(r.verdict === 'differs'
          ? [...(typeof r.difference === 'number' ? [gap(r)] : []), r.knownDifference]
          : []),
      ];
      for (const note of notes) out.push(`          ${note}`);
    }
  }
  const n = (v: string) => all.filter((r) => r.verdict === v).length;
  out.push(`${matching(n('match'), all.length)}.`);
  if (n('differs'))
    out.push(`${n('differs')} ${n('differs') === 1 ? 'differs' : 'differ'} for a stated reason.`);
  if (n('fail')) out.push(`${n('fail')} ${n('fail') === 1 ? 'does' : 'do'} not agree.`);
  if (n('error')) out.push(`${n('error')} could not be worked out.`);
  return out.join('\n');
}

const findingText = (f: Finding) =>
  `  ${f.level}   ${f.rule}\n         ${f.saw}\n         ${f.matters}\n         ${f.todo}`;

/** The linter's findings, the ones to repair first. */
export function printLint({ findings, cannotTell }: LintReport, checks: number): string {
  const fix = findings.filter((f) => f.level === 'fix');
  const look = findings.filter((f) => f.level === 'look');
  const out = [...fix, ...look].map(findingText);
  out.push(
    findings.length === 0
      ? `Nothing to repair in ${count(checks, 'check')}.`
      : `${fix.length} to fix and ${look.length} to look at, in ${count(checks, 'check')}.`,
  );
  if (cannotTell.length > 0)
    out.push('', 'Could not tell:', ...cannotTell.map((c) => `  ${c.rule}: ${c.why}`));
  return out.join('\n');
}

const HAPPENED = {
  'no-change': 'The line ran and no answer changed at all.',
  'within-tolerance': 'An answer moved, but stayed within its tolerance.',
  'never-run': 'No check reaches this line.',
} as const;

/** What went unnoticed, and where. */
export function printPlant(report: Report): string {
  const { mistakes: m, outcomes, lines, unnoticed } = report;
  const files = report.files.length === 1 ? report.files[0]?.file : count(report.files.length, 'file');
  const n = (x: number) => x.toLocaleString('en-GB');
  const bound = (x: number) => `${Math.round(100 * x)}%`;
  const out = [
    m.planted < m.planned
      ? `${n(m.planted)} of ${n(m.planned)} possible mistakes planted in ${files}, one at a time, drawn at random with seed ${report.seed}.`
      : `${count(m.planted, 'mistake')} planted in ${files}, one at a time.`,
    `Your checks noticed ${n(m.noticed)} of ${n(m.planted)}: ${percent(m.noticed, m.planted)} (95% interval ${bound(m.interval[0])} to ${bound(m.interval[1])}, if these are taken as a sample of mistakes of these kinds).`,
  ];
  if (report.places.reached * 2 < report.places.planted)
    out.push(
      `The checks reach fewer than half of the places where a mistake could be planted: ${n(report.places.reached)} of ${n(report.places.planted)}.`,
    );
  if (unnoticed.length > 0) {
    const worst = [...lines]
      .sort((a, b) => b.planted - b.noticed - (a.planted - a.noticed))
      .slice(0, MOST_LINES);
    const listedLines = lines.filter((l) => worst.includes(l));
    const where = (l: { file: string; line: number }) =>
      report.files.length === 1 ? `line ${l.line}` : `${l.file} line ${l.line}`;
    const label = Math.max(...listedLines.map((l) => where(l).length));
    const code = Math.max(...listedLines.map((l) => Math.min(72, [...l.text].length)));
    out.push('', 'Where a mistake would go unnoticed:');
    for (const l of listedLines)
      out.push(
        `  ${pad(where(l), label)}   ${pad(cut(l.text, 72), code)}   ${l.planted - l.noticed} of ${l.planted}`,
      );
    if (lines.length > listedLines.length)
      out.push(`  and ${count(lines.length - listedLines.length, 'more line')}. --json lists them all.`);
    const common = (Object.keys(HAPPENED) as (keyof typeof HAPPENED)[]).reduce((a, b) =>
      outcomes[b] > outcomes[a] ? b : a,
    );
    const [top] = worst;
    const example =
      unnoticed.find((u) => u.line === top?.line && u.file === top.file && u.outcome === common) ??
      unnoticed[0];
    if (example)
      out.push(
        `For example: ${where(example)}, ${example.was} -> ${example.now} (${KINDS[example.kind].title}). ${HAPPENED[example.outcome]}`,
      );
    const parts = [
      outcomes['no-change'] && `${n(outcomes['no-change'])} left every answer exactly as it was`,
      outcomes['within-tolerance'] &&
        `${n(outcomes['within-tolerance'])} moved an answer that stayed within its tolerance`,
      outcomes['never-run'] &&
        `${n(outcomes['never-run'])} ${outcomes['never-run'] === 1 ? 'is' : 'are'} on lines that no check reaches`,
    ].filter(Boolean) as string[];
    out.push(`Of the ${n(unnoticed.length)} that went unnoticed, ${listed(parts)}.`);
    out.push(readingSentence(report.read, unnoticed.length));
  }
  if (m.setAsideAsText > 0)
    out.push(
      `${count(m.setAsideAsText, 'mistake')} ${m.setAsideAsText === 1 ? 'was' : 'were'} left out because the place holds text, not numbers.`,
    );
  return out.join('\n');
}

/** Where to look next. The code's own answers appear only when asked for. */
export function printNext(advice: Advice): string {
  const { before, planted, lookups, outOfReach, complete } = advice;
  const cell = (l: Lookup) =>
    Object.entries(l.inputs)
      .map(([k, v]) => `${k} ${v}`)
      .join(', ');
  const rest = () => {
    if (outOfReach.length === 0) return 'No mistake is left unnoticed.';
    const lines = new Map<string, number>();
    for (const m of outOfReach) lines.set(`${m.file}:${m.line}`, (lines.get(`${m.file}:${m.line}`) ?? 0) + 1);
    const [[where, most]] = [...lines].sort((a, b) => b[1] - a[1]) as [[string, number]];
    const files = new Set(outOfReach.map((m) => m.file)).size;
    const at = `line ${where.slice(where.lastIndexOf(':') + 1)}${files > 1 ? ` of ${where.slice(0, where.lastIndexOf(':'))}` : ''}`;
    return `${count(outOfReach.length, 'mistake')} ${outOfReach.length === 1 ? 'is' : 'are'} out of its reach, ${most === outOfReach.length ? 'all' : most} of them on ${at}.`;
  };
  if (lookups.length === 0)
    return `No cell of this grid would notice a mistake that your checks miss (they notice ${before} of ${planted}). ${rest()}`;
  const width = Math.max(...lookups.map((l) => cell(l).length));
  const out = [lookups.length === 1 ? 'Look up this cell next:' : 'Look up these cells next, in this order:'];
  lookups.forEach((l, i) => {
    const total = before + l.total;
    const gain =
      i === 0
        ? `would notice ${count(l.notices, `${before > 0 ? 'more ' : ''}mistake`)} (${total} of ${planted})`
        : `${String(l.notices).padStart(2)} more (${total})`;
    out.push(
      `  ${i + 1}. ${pad(cell(l), width)}    ${gain}${l.codeSays === undefined ? '' : `    the code says ${l.codeSays}`}`,
    );
  });
  out.push(
    complete
      ? `Nothing else in this grid would notice more. ${rest()}`
      : 'More cells would help too. Leave out --limit to see them.',
  );
  if (lookups[0]?.codeSays === undefined)
    out.push(
      'Read the value in the source before you run the code. Use --show if you want to see what the code says.',
    );
  return out.join('\n');
}

/** What `run` would start, without starting any of it. */
export function dryRun(path: string, name: string): string {
  if (!/\.json$/i.test(path))
    return `${name} is itself a program. "run" would load it with everything it imports, and call the "run" function of every check in it. Nothing was started.`;
  const read = readList(readJson(path, name));
  if (!read.ok)
    throw new Unusable(`${name} cannot be used yet:\n${read.problems.map((p) => `  ${p}`).join('\n')}`);
  const calls = read.list.groups.flatMap((g) => g.checks.map((c) => c.run));
  const lines = calls.map((run) =>
    'command' in run
      ? `  starts   ${run.command.map((word) => (/^[\w./:=@%+-]+$/.test(word) ? word : JSON.stringify(word))).join(' ')}`
      : 'python' in run
        ? `  calls    ${run.python} in ${interpreter()}`
        : `  calls    ${run.js}`,
  );
  return [`"run" would do this, in the folder of ${name}:`, ...new Set(lines), 'Nothing was started.'].join(
    '\n',
  );
}

export const HELP = `known-answer <command> [list]

Checks code against numbers somebody else published, and measures whether those
checks would notice a mistake.

  init    write a small example that works: known-answers.json and wind.js
  run     compare the code with every published value
  lint    question the evidence: does it come from outside, could it fail at all?
  plant   plant small mistakes in the code, one at a time, and list the unnoticed
  next    say which cell of a printed table to look up next
  say     write the result as a paragraph
  page    write one HTML file that shows the checks and runs them again

The list is known-answers.json or src/proof/checks.ts, or the file you name.

  --json                every command: print the result as JSON
  --code "src/**/*.ts"  the files that mistakes are planted in
  --dry                 run: show what would be started, and start nothing
  --max 2000            plant, next, say: plant at most this many mistakes
  --seed 20261224       plant, next, say: seed of the draw when there are more
  --out FILE            plant: save the report. page: where to write
  --at-least 0.9        plant: exit with 1 if a smaller share is noticed
  --inspect 30          plant: write unnoticed mistakes to a file for you to read
  --inspected FILE      plant, say: count the findings you wrote in that file
  --grid FILE           next: the table's rows and columns, if not in the list
  --limit 3             next: suggest at most this many cells
  --show                next: also show what the code says there
  --format text|md|json say: how to write it
  --report FILE         say, page: use a saved report instead of measuring again

Exit codes: 0 done; 1 a check failed, evidence must be repaired, or --at-least
was not reached; 2 the input could not be used.

A list starts programs on your computer, as a test suite does. Run only lists
you trust, and look first with "known-answer run --dry".`;
