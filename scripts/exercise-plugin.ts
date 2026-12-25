/**
 * Everything the site needs that is made while it is built, handed to the pages as `virtual:` modules. The three
 * formulas are rewritten here with the switch inside, so the parser never has to travel to a visitor.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { transform } from 'esbuild';
import type { Plugin } from 'vite';
import { kidneyEgfr, type Printed, seaDepth, windChill } from '../data/printed.ts';
import { asModule, buildSwitched, compile } from '../src/cli/bundle.ts';
import { paragraph, type Report } from '../src/core/say.ts';
import { Exercise, type Program } from '../src/web/bench.ts';
import { KNOWN, testFileIn } from '../src/web/mini-vitest.ts';
import { toHtml } from './markdown.ts';

const root = resolve(import.meta.dirname, '..');
const read = (file: string) => readFileSync(resolve(root, file), 'utf8');
const readIf = (file: string) => (existsSync(resolve(root, file)) ? read(file) : undefined);
const json = (value: unknown) => JSON.stringify(value);

const TARGETS = { 'wind-chill': 'windChill', 'sea-depth': 'seaDepth', 'kidney-egfr': 'egfr' } as const;

/** The browser's stand-in for Vitest knows only some of it. A reply that needs more must stop the build, not a visitor. */
function refuseUnknown(tests: string, name: string) {
  for (const [, matcher] of tests.matchAll(/\)\s*(?:\.not)?\.(to[A-Z]\w*)\(/g))
    if (matcher && !KNOWN.matchers.includes(matcher))
      throw new Error(`${name} uses ${matcher}, which src/web/mini-vitest.ts does not have.`);
}

async function built(name: keyof typeof TARGETS) {
  const tests = testFileIn(read(`study/demo-tests/${name}.reply.txt`));
  refuseUnknown(tests, name);
  const folder = resolve(root, 'src/formulas');
  const { body, sites } = await buildSwitched({
    entry: `${tests}\nexport { ${TARGETS[name]} as target };`,
    folder,
    targets: [resolve(folder, `${name}.ts`)],
    external: ['vitest'],
    platform: 'browser',
  });
  return { body, sites, source: read(`src/formulas/${name}.ts`) };
}

async function exercise(name: keyof typeof TARGETS): Promise<string> {
  const { body, sites, source } = await built(name);
  return `${asModule(body)}export const sites = ${json(sites)};\nexport const source = ${json(source)};\n`;
}

export interface AfterCorrectCode {
  slug: string;
  planted: number;
  tests: number;
  printed: number;
}

/** Exercises 1 to 3 in three lines: tests written for correct code, every mistake planted afterwards. */
export async function afterCorrectCode(): Promise<AfterCorrectCode[]> {
  const tables: Record<keyof typeof TARGETS, readonly Printed[]> = {
    'wind-chill': windChill,
    'sea-depth': seaDepth,
    'kidney-egfr': kidneyEgfr,
  };
  const rows: AfterCorrectCode[] = [];
  for (const slug of Object.keys(TARGETS) as (keyof typeof TARGETS)[]) {
    const { body, sites, source } = await built(slug);
    const program: Program = { make: compile(body, slug), sites, source };
    const { printed, tests } = await new Exercise(program, tables[slug]).all();
    const noticed = (m: typeof tests) => m.rows.filter((r) => r.outcome === 'noticed').length;
    rows.push({ slug, planted: tests.planted, tests: noticed(tests), printed: noticed(printed) });
  }
  return rows;
}

/** A comma-separated file with quoted fields, as rows of named values. */
export function csv(text: string): Record<string, string>[] {
  const rows: string[][] = [[]];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (text[i + 1] === '"') field += text[i++];
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ',' || c === '\n') {
      rows.at(-1)?.push(field.replace(/\r$/, ''));
      field = '';
      if (c === '\n') rows.push([]);
    } else field += c;
  }
  if (field) rows.at(-1)?.push(field);
  const [head = [], ...body] = rows.filter((r) => r.length > 1);
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

const FIRST = 'study/mistake-first';
const correctFile = (formula: string) =>
  existsSync(resolve(root, `src/formulas/${formula}.ts`))
    ? `src/formulas/${formula}.ts`
    : `${FIRST}/obscure/${formula}.ts`;

interface Drawn {
  id: string;
  formula: string;
  line: number;
  wrongLine: string;
}
const drawn = (): Drawn[] => [
  ...JSON.parse(read(`${FIRST}/cases.json`)),
  ...JSON.parse(read(`${FIRST}/cases-2.json`)),
];

/** The 48 mistake-first cases as they were scored, without any code. */
export function mistakeFirst() {
  const remarks = new Map(csv(read(`${FIRST}/remarks.csv`)).map((r) => [r.id, r]));
  const lines = new Map(drawn().map((c) => [c.id, c]));
  return csv(read(`${FIRST}/results.csv`)).map((r) => {
    const id = r.id as string;
    const line = Number(r.line);
    const wrong = lines.get(id);
    const said = remarks.get(id);
    if (!wrong || !said) throw new Error(`${id} is in results.csv but not in the other files.`);
    return {
      id,
      set: r.arm as 'famous' | 'obscure',
      formula: r.formula as string,
      line,
      kind: r.operator as string,
      was: r.was as string,
      now: r.now as string,
      wrongLine: wrong.wrongLine,
      rightLine: (read(correctFile(r.formula as string)).split('\n')[line - 1] ?? '').trim(),
      tests: Number(r.tests),
      doesNotSee: Number(r.does_not_see),
      notices: Number(r.notices),
      defends: Number(r.defends),
      broken: Number(r.broken),
      noticed: r.noticed === 'yes',
      remark: said.remark as string,
      quote: said.quote as string,
    };
  });
}

/** The 48 cases as programs: every function, right and wrong, and every test file, ready to run without a compiler. */
async function mistakeFirstRun(): Promise<string> {
  const program = async (code: string) =>
    (await transform(code, { loader: 'ts', format: 'cjs', target: 'es2022', minifySyntax: true })).code;
  const functions = async (file: string) => `(module) => {${await program(read(file))}}`;
  const parts: string[] = [];
  const formulas = new Set(drawn().map((c) => c.formula));
  for (const f of formulas) parts.push(`right[${json(f)}] = ${await functions(correctFile(f))};`);
  for (const { id } of drawn()) {
    const reply = read(`${FIRST}/replies/${id}.reply.txt`);
    const tests = testFileIn(reply);
    refuseUnknown(tests, id);
    parts.push(`wrong[${json(id)}] = ${await functions(`${FIRST}/wrong/${id}.ts`)};`);
    parts.push(`tests[${json(id)}] = (module, require) => {${await program(tests)}};`);
    parts.push(`replies[${json(id)}] = ${json(reply)};`);
  }
  return `export const right = {}, wrong = {}, tests = {}, replies = {};\n${parts.join('\n')}`;
}

const REPOSITORY = 'https://github.com/AnupKumarJha/known-answer';

/** What the Study page shows. Papers that do not exist yet are left out, and appear with the next build after they do. */
export function studyPapers(folder = 'study') {
  const paper = (file: string, under = 3) => {
    const text = readIf(`${folder}/${file}`);
    if (text === undefined) return undefined;
    const base = `${REPOSITORY}/blob/main/${folder}/${file.replace(/[^/]*$/, '')}`;
    const [, title = '', rest = text] = /^# (.+)\n([\s\S]*)$/.exec(text) ?? [];
    return { title, html: toHtml(rest, { under: under - 1, base }) };
  };
  /** A part is shown only when both its numbers and its report are there. Of the numbers the page gets those it uses. */
  const withNumbers = (part: string, ...used: string[]) => {
    const numbers = readIf(`${folder}/${part}/RESULTS.json`);
    const its = paper(`${part}/REPORT.md`);
    if (!numbers || !its) return undefined;
    const all = Object.entries(JSON.parse(numbers) as Record<string, unknown>);
    return { report: its, results: Object.fromEntries(all.filter(([key]) => used.includes(key))) as unknown };
  };
  return {
    plan: paper('PLAN.md'),
    outcome: paper('results/summary.md'),
    deviations: paper('DEVIATIONS.md') ?? paper('results/DEVIATIONS.md'),
    sharedAuthor: withNumbers('shared-author', 'models'),
    // The later parts: matched pairs, the printed page beside the code, other makers, one instruction, and the repair.
    twins: withNumbers('twins', 'main_result'),
    openBook: withNumbers('open-book', 'equation', 'answer'),
    otherMakers: withNumbers('other-makers', 'part_A_own_mistakes', 'part_B_other_makers_read_claude'),
    keepRed: withNumbers('keep-red', 'all'),
    mend: withNumbers('mend', 'pairs', 'counts'),
    // Test files that saw that the function does not give the printed answer, and then hid it.
    hidden: readIf(`${folder}/open-book/green.csv`)
      ?.split('\n')
      .filter((line) =>
        /,(?:switched off|the function's own number in its place|a test demands that)/.test(line),
      ).length,
  };
}

export interface CaseEntry {
  slug: string;
  name: string;
  line: string;
  site: string;
  repo: string;
  /** The file, relative to the folder of cases.json's parent. */
  module: string;
  commit?: string;
  sha256?: string;
  bytes?: number;
  licence?: string;
}

function readCases(list: string): { cases: CaseEntry[]; file: (c: CaseEntry) => Buffer } {
  const { version, cases } = JSON.parse(readFileSync(list, 'utf8')) as {
    version: number;
    cases: CaseEntry[];
  };
  if (version !== 1) throw new Error(`${list}: this build reads version 1.`);
  return { cases, file: (c) => readFileSync(resolve(list, '../..', c.module)) };
}

/** What the Proof page needs of docs/self-report.json. The whole report lists every unnoticed line and is far larger. */
export function selfReport() {
  const text = readIf('docs/self-report.json');
  if (!text) return undefined;
  const report: Report = JSON.parse(text);
  return { mistakes: report.mistakes, files: report.files, paragraph: paragraph(report) };
}

export function siteData(): Plugin {
  const list = resolve(root, process.env.KNOWN_ANSWER_CASES ?? 'cases/cases.json');
  const make: Record<string, () => string | Promise<string>> = {
    'exercise/wind-chill': () => exercise('wind-chill'),
    'exercise/sea-depth': () => exercise('sea-depth'),
    'exercise/kidney-egfr': () => exercise('kidney-egfr'),
    'reply/wind-chill': () => `export default ${json(read('study/demo-tests/wind-chill.reply.txt'))};`,
    'reply/sea-depth': () => `export default ${json(read('study/demo-tests/sea-depth.reply.txt'))};`,
    'reply/kidney-egfr': () => `export default ${json(read('study/demo-tests/kidney-egfr.reply.txt'))};`,
    'mistake-first': () => `export const cases = ${json(mistakeFirst())};`,
    'mistake-first/run': mistakeFirstRun,
    study: async () =>
      `export const papers = ${json(studyPapers(process.env.KNOWN_ANSWER_STUDY))};\nexport const afterCorrect = ${json(await afterCorrectCode())};`,
    'self-report': () => `export const report = ${json(selfReport())};`,
    cases: () => `export const cases = ${json(readCases(list).cases)};`,
  };
  const PREFIX = 'virtual:';
  return {
    name: 'known-answer-site',
    resolveId: (id) => (id.startsWith(PREFIX) && id.slice(PREFIX.length) in make ? `\0${id}` : undefined),
    load: (id) => (id.startsWith(`\0${PREFIX}`) ? make[id.slice(PREFIX.length + 1)]?.() : undefined),
    // Not under /cases/, which would collide with the address of the page.
    generateBundle() {
      const { cases, file } = readCases(list);
      for (const c of cases) {
        const source = file(c);
        const sha256 = createHash('sha256').update(source).digest('hex');
        if (c.sha256 && c.sha256 !== sha256)
          throw new Error(`${c.module} is not the file that was recorded in cases.json. Add the case again.`);
        this.emitFile({ type: 'asset', fileName: `case-files/${c.slug}/proof.js`, source });
      }
    },
  };
}
