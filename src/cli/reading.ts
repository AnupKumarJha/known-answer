/** The file a person fills in after reading mistakes that no check noticed. */
import { draw, Mt19937 } from '../core/random.ts';
import type { Reading, Report } from '../core/say.ts';
import { readJson } from './files.ts';
import { Unusable } from './unusable.ts';

export const FINDINGS = ['cannot-matter', 'needs-a-check', 'out-of-scope'] as const;
type Verdict = (typeof FINDINGS)[number];

interface Item {
  key: string;
  file: string;
  line: number;
  text: string;
  was: string;
  now: string;
  outcome: string;
  finding: Verdict | '';
  note: string;
}

/** A seeded draw of unnoticed mistakes, each with room for a finding. */
export function toRead(report: Report, howMany: number): string {
  const { unnoticed, lines, seed } = report;
  const order = new Map(unnoticed.map((u, i) => [u.key, i]));
  const mistakes = draw(unnoticed, Math.min(howMany, unnoticed.length), new Mt19937(seed))
    .sort((a, b) => (order.get(a.key) ?? 0) - (order.get(b.key) ?? 0))
    .map(
      ({ key, file, line, was, now, outcome }): Item => ({
        key,
        file,
        line,
        text: lines.find((l) => l.file === file && l.line === line)?.text ?? '',
        was,
        now,
        outcome,
        finding: '',
        note: '',
      }),
    );
  const how =
    'For each mistake write one finding: "cannot-matter" if it can never change an answer, "needs-a-check" if a published value could show it, "out-of-scope" if the line is not about the published method. Say why in the note. Then run: known-answer plant --inspected FILE';
  return `${JSON.stringify({ format: 'known-answer/reading', version: 1, how, seed, unnoticed: unnoticed.length, mistakes }, null, 2)}\n`;
}

/** Counts the findings of a filled-in file, and refuses one that is about other code. */
export function readFindings(path: string, name: string, report: Report): Reading {
  const file = readJson(path, name) as { mistakes?: Item[] } | null;
  if (!file || !Array.isArray(file.mistakes))
    throw new Unusable(`${name} is not a file made by "known-answer plant --inspect 30".`);
  const current = new Set(report.unnoticed.map((u) => u.key));
  const gone = file.mistakes.filter((m) => !current.has(m.key));
  if (gone.length > 0)
    throw new Unusable(
      `${name} is about other code or another list: ${gone.length} of its ${file.mistakes.length} mistakes ${gone.length === 1 ? 'is' : 'are'} no longer among the unnoticed (${gone[0]?.key}). Make a new one with --inspect.`,
    );
  const wrong = file.mistakes.find((m) => m.finding && !FINDINGS.includes(m.finding));
  if (wrong) throw new Unusable(`${name}: "${wrong.finding}" is not a finding. Use ${FINDINGS.join(', ')}.`);
  const n = (f: Verdict) => file.mistakes?.filter((m) => m.finding === f).length ?? 0;
  const [cannotMatter, needsACheck, outOfScope] = [n('cannot-matter'), n('needs-a-check'), n('out-of-scope')];
  // Drawn but not judged yet is not read.
  return { drawn: cannotMatter + needsACheck + outOfScope, cannotMatter, needsACheck, outOfScope };
}
