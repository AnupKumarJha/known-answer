// Makes summary.json and summary.md from mistakes.csv and projects.json, so that anybody can check them:
// node scripts/study/summarise.ts study/results
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { type Interval, meanInterval, pairedDifference, signFlip, wilson } from '../../src/core/numbers.ts';

type Csv = Record<string, string>;
interface Share {
  noticed: number;
  share: number;
  interval: Interval;
}
interface Compared {
  planted: number;
  both: number;
  onlyUnit: number;
  onlyKnown: number;
  neither: number;
  unit: Share;
  known: Share;
  difference: number;
  interval: Interval;
}
/** What run.ts writes about each project besides its rows. */
interface Measured {
  project: string;
  notMeasured?: string;
  leftOut?: { item: string; why: string }[];
}

export const HEADER =
  'project,commit,key,file,line,place,kind,was,now,unit_reached,known_reached,unit_noticed,known_noticed,unit_how,known_how,unit_first,known_first,real_tests,unit_noticed_without_published'.split(
    ',',
  );

/** RFC 4180. A field that a spreadsheet would take for a formula gets an apostrophe. */
export const csvLine = (fields: readonly (string | number)[]): string =>
  fields
    .map((f) => {
      const text = typeof f === 'string' && /^[=+\-@]/.test(f) ? `'${f}` : String(f);
      return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
    })
    .join(',');

export function readCsv(text: string): Csv[] {
  const rows: string[][] = [];
  let row: string[] = [];
  for (const m of text.matchAll(/(?:"((?:[^"]|"")*)"|([^,\r\n]*))(,|\r?\n|$)/g)) {
    if (m[0] === '' && row.length === 0) break;
    row.push(m[1] === undefined ? (m[2] ?? '') : m[1].replaceAll('""', '"'));
    if (m[3] !== ',') {
      rows.push(row);
      row = [];
    }
  }
  const [header = [], ...body] = rows;
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ''])));
}

const noticed = (row: Csv, list: 'unit' | 'known') => row[`${list}_noticed`] === 'yes';

/** The four cells and what follows from them, for one project. */
function compare(rows: readonly Csv[], unit = (r: Csv) => noticed(r, 'unit')): Compared {
  const n = (u: boolean, k: boolean) => rows.filter((r) => unit(r) === u && noticed(r, 'known') === k).length;
  const counts = {
    both: n(true, true),
    onlyUnit: n(true, false),
    onlyKnown: n(false, true),
    neither: n(false, false),
  };
  const planted = rows.length;
  const { both, onlyUnit, onlyKnown, neither } = counts;
  const share = (x: number): Share => ({
    noticed: x,
    share: planted ? x / planted : 0,
    interval: wilson(x, planted),
  });
  return {
    planted,
    ...counts,
    unit: share(both + onlyUnit),
    known: share(both + onlyKnown),
    ...pairedDifference({ both, onlyFirst: onlyUnit, onlySecond: onlyKnown, neither }),
  };
}

/** The mean over projects, each weighing the same. */
function overall(parts: readonly Compared[]) {
  const differences = parts.filter((p) => p.planted > 0).map((p) => p.difference);
  if (differences.length < 2) return undefined;
  return { projects: differences.length, ...meanInterval(differences), signFlip: signFlip(differences) };
}

const points = (x: number) => (100 * x).toFixed(1);
const percent = (x: number) => `${Math.round(100 * x)}%`;

function inWords(all: ReturnType<typeof overall>, total: Compared): string {
  const missed = total.planted - total.unit.noticed;
  const out = [
    `Of ${total.planted} planted mistakes the AI's own tests missed ${missed}. The published values caught ${total.onlyKnown} of those ${missed}.`,
  ];
  if (!all) {
    out.push('One project says nothing about the difference in general.');
    return out.join(' ');
  }
  const [low, high] = [100 * all.interval[0], 100 * all.interval[1]];
  const many = all.projects === 9 ? 'Nine' : String(all.projects);
  out.push(
    low > 0
      ? "The AI's own tests noticed more."
      : high < 0
        ? 'The known answers noticed more.'
        : `${many} projects cannot tell the two apart.`,
  );
  if (low >= -10 && high <= 10) out.push('Any difference is smaller than ten points.');
  return out.join(' ');
}

export function summarise(folder: string) {
  const rows = readCsv(readFileSync(join(folder, 'mistakes.csv'), 'utf8'));
  const measured: Measured[] = JSON.parse(readFileSync(join(folder, 'projects.json'), 'utf8'));
  const names = [...new Set(rows.map((r) => r.project))];
  const by = (choose: (r: Csv) => boolean, unit?: (r: Csv) => boolean) =>
    names.map((p) =>
      compare(
        rows.filter((r) => r.project === p && choose(r)),
        unit,
      ),
    );
  const everything = by(() => true);
  const own = by(
    () => true,
    (r) => r.unit_noticed_without_published === 'yes',
  );
  const numbers = by((r) => r.place === 'number');
  const others = by((r) => r.place !== 'number');
  const real = rows.filter((r) => r.real_tests);
  const agree = real.filter((r) => (r.real_tests === 'noticed') === noticed(r, 'unit')).length;
  const total = compare(rows);
  const all = overall(everything);
  const sentence = rows.length ? inWords(all, total) : 'No project could be measured.';
  const summary = {
    sentence,
    total,
    projects: names.map((project, i) => ({ project, ...everything[i] })),
    overall: all,
    numbers: overall(numbers),
    others: overall(others),
    withoutPublishedValues: overall(own),
    realRuns: { planted: real.length, agree },
    measured,
  };
  writeFileSync(join(folder, 'summary.json'), `${JSON.stringify(summary, null, 2)}\n`);

  const table = (parts: readonly Compared[]) =>
    [
      '| Project | Planted | Unit tests | Known answers | Both | Neither | Only known answers | Only unit tests | Difference, points |',
      '|---|---:|---:|---:|---:|---:|---:|---:|---:|',
      ...names.flatMap((name, i) => {
        const p = parts[i];
        if (!p?.planted) return [];
        const share = (s: Share) =>
          `${s.noticed} (${percent(s.share)}; ${percent(s.interval[0])} to ${percent(s.interval[1])})`;
        return `| ${name} | ${p.planted} | ${share(p.unit)} | ${share(p.known)} | ${p.both} | ${p.neither} | ${p.onlyKnown} | ${p.onlyUnit} | ${points(p.difference)} (${points(p.interval[0])} to ${points(p.interval[1])}) |`;
      }),
    ].join('\n');
  const mean = (o: ReturnType<typeof overall>) =>
    o
      ? `Mean difference over ${o.projects} projects, unit tests minus known answers: ${points(o.mean)} points, 95% t interval ${points(o.interval[0])} to ${points(o.interval[1])} on ${o.projects - 1} degrees of freedom. Sign-flip test: ${o.signFlip.larger + o.signFlip.equal} of ${o.signFlip.patterns} patterns give a sum as large or larger; two-sided share ${o.signFlip.twoSided.toFixed(3)}.`
      : 'Fewer than two projects, so there is no mean difference.';
  const left = measured.flatMap((m) =>
    m.notMeasured
      ? [`- ${m.project}: not measured, because ${m.notMeasured}`]
      : (m.leftOut ?? []).map((l) => `- ${m.project}: ${l.item} (${l.why})`),
  );
  const text = [
    '# What was noticed',
    sentence,
    'Unit tests: the tests the AI wrote. Known answers: its comparisons with published values. Shares have a 95% Wilson interval, differences Newcombe’s paired interval.',
    table(everything),
    mean(all),
    '## Mistakes in numbers',
    table(numbers),
    mean(summary.numbers),
    '## All other mistakes',
    table(others),
    mean(summary.others),
    '## Unit tests that do not contain a published value',
    'A test counts as containing one if a number of four or more significant digits in its text equals an expected value of the same project’s list.',
    table(own),
    mean(summary.withoutPublishedValues),
    '## Check on the runner',
    `The real test command was run in a copy of the project for ${real.length} of the mistakes. It agreed with the runner on ${agree}.`,
    '## Left out',
    left.length ? left.join('\n') : 'Nothing.',
  ];
  writeFileSync(join(folder, 'summary.md'), `${text.join('\n\n')}\n`);
  return summary;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const { sentence } = summarise(process.argv[2] ?? 'study/results');
  console.log(sentence);
}
