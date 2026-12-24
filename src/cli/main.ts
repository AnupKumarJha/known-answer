#!/usr/bin/env node
/** The command `known-answer`. Exit codes: 0 done, 1 a check failed or something must be repaired, 2 unusable input. */
import { existsSync, writeFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { lint } from '../core/lint.ts';
import { count, markdown, paragraph, type Report } from '../core/say.ts';
import { version } from '../core/version.ts';
import { advise } from './advise.ts';
import { findList, nameIn, readJson } from './files.ts';
import { readHistory, readRepository } from './git.ts';
import { init } from './init.ts';
import { type Opened, open } from './load.ts';
import { type Options, readOptions } from './options.ts';
import { page } from './page.ts';
import { dryRun, HELP, printLint, printNext, printPlant, printRun } from './print.ts';
import { readFindings, toRead } from './reading.ts';
import { reportOn, runList } from './results.ts';
import { Unusable } from './unusable.ts';

const TO_READ = 'unnoticed-to-read.json';

/** Everything meant for the reader goes to one place; notes about progress go to the other. */
const print = (text: string) => process.stdout.write(`${text}\n`);
const note = (text: string) => process.stderr.write(`${text}\n`);
const printJson = (value: unknown) => print(JSON.stringify(value, null, 2));

/** A counter on a terminal, nothing in a log file. */
const progress = () =>
  process.stderr.isTTY
    ? {
        onRow: (_: unknown, done: number, of: number) => {
          if (done % 25 === 0 || done === of)
            process.stderr.write(done === of ? '\r\x1b[K' : `\r${done} of ${of} mistakes planted`);
        },
      }
    : {};

async function run(options: Options, path: string, name: string): Promise<number> {
  if (options.dry) {
    print(dryRun(path, name));
    return 0;
  }
  const opened = await open(path, name, options.code);
  const results = await runList(opened);
  if (options.json) printJson({ format: 'known-answer/run', version: 1, tool: version, results });
  else
    print(
      printRun(
        opened.groups.map((g) => ({ title: g.title, results: results.filter((r) => r.group === g.id) })),
      ),
    );
  return results.some((r) => r.verdict === 'fail' || r.verdict === 'error') ? 1 : 0;
}

function question(opened: Opened, json: boolean): number {
  const checks = opened.groups.flatMap((g) => g.checks);
  const found = lint(opened.groups, {
    repository: readRepository(opened.folder),
    history: readHistory(checks, opened.evidence, opened.code),
  });
  if (json) printJson({ format: 'known-answer/lint', version: 1, tool: version, ...found });
  else print(printLint(found, checks.length));
  return found.findings.some((f) => f.level === 'fix') ? 1 : 0;
}

/** Measures the list, together with what a person found by reading unnoticed mistakes. */
async function measured(options: Options, opened: Opened): Promise<Report> {
  const { report, leftOut } = await reportOn(opened, {
    max: options.max,
    seed: options.seed,
    ...progress(),
  });
  if (leftOut.length > 0)
    note(
      `${count(leftOut.length, 'check starts', 'checks start')} a program and took no part: mistakes are planted only in code the list calls directly.`,
    );
  if (options.inspected) report.read = readFindings(resolve(options.inspected), options.inspected, report);
  return report;
}

async function plant(options: Options, opened: Opened): Promise<number> {
  // Before the long part, not after it.
  if (options.inspect && existsSync(TO_READ))
    throw new Unusable(
      `${TO_READ} is already here and may hold somebody's findings. Move or delete it first.`,
    );
  const report = await measured(options, opened);
  if (options.out) writeFileSync(options.out, `${JSON.stringify(report, null, 2)}\n`);
  if (options.json) printJson(report);
  else print(printPlant(report));
  if (options.out) note(`Wrote ${options.out}.`);
  if (options.inspect) {
    if (report.unnoticed.length === 0) note('Every mistake was noticed, so there is none to read.');
    else {
      writeFileSync(TO_READ, toRead(report, options.inspect), { flag: 'wx' });
      note(
        `Wrote ${TO_READ} with ${count(Math.min(options.inspect, report.unnoticed.length), 'mistake')} to read. Fill in each "finding", then run: known-answer plant --inspected ${TO_READ}`,
      );
    }
  }
  const { share, noticed, planted } = report.mistakes;
  if (options.atLeast !== undefined && noticed / planted < options.atLeast) {
    note(`The share noticed, ${share}, is below the ${options.atLeast} asked for with --at-least.`);
    return 1;
  }
  return 0;
}

function savedReport(file: string): Report {
  const report = readJson(resolve(file), file) as Report | null;
  if (report?.format !== 'known-answer/plant')
    throw new Unusable(`${file} is not a report made by "known-answer plant --out report.json".`);
  if (report.version !== 1)
    throw new Unusable(`${file} is a report of version ${report.version}. This program reads version 1.`);
  return report;
}

async function say(options: Options): Promise<number> {
  let report: Report;
  if (options.report) {
    report = savedReport(options.report);
    if (options.inspected) report.read = readFindings(resolve(options.inspected), options.inspected, report);
  } else report = await measured(options, await theList(options));
  if (options.format === 'json') printJson({ paragraph: paragraph(report), report });
  else print(options.format === 'md' ? markdown(report).trimEnd() : paragraph(report));
  return 0;
}

const pathOf = (options: Options) => {
  const path = findList(options.list, process.cwd());
  return { path, name: nameIn(process.cwd(), path) || basename(path) };
};
const theList = (options: Options) => {
  const { path, name } = pathOf(options);
  return open(path, name, options.code);
};

async function main(argv: readonly string[]): Promise<number> {
  const options = readOptions(argv);
  if (options.version) {
    print(version);
    return 0;
  }
  if (options.help || !options.command) {
    print(HELP);
    return 0;
  }
  switch (options.command) {
    case 'init':
      print(init(process.cwd()));
      return 0;
    case 'run': {
      const { path, name } = pathOf(options);
      return run(options, path, name);
    }
    case 'lint':
      return question(await theList(options), options.json);
    case 'plant':
      return plant(options, await theList(options));
    case 'next': {
      const advice = await advise(await theList(options), options.grid, { ...options, ...progress() });
      if (options.json) printJson({ format: 'known-answer/next', version: 1, tool: version, ...advice });
      else print(printNext(advice));
      return 0;
    }
    case 'say':
      return say(options);
    default: {
      const report = options.report ? savedReport(options.report) : undefined;
      const out = options.out ?? 'proof.html';
      const { html, summary } = await page(await theList(options), out, report);
      writeFileSync(out, html);
      print(options.json ? JSON.stringify({ wrote: out }) : `Wrote ${out}. ${summary}`);
      return 0;
    }
  }
}

// `known-answer run | head` closes the pipe early, which is no error.
process.stdout.on('error', (e: NodeJS.ErrnoException) => {
  if (e.code !== 'EPIPE') throw e;
  process.exit(0);
});

main(process.argv.slice(2)).then(
  (code) => {
    process.exitCode = code;
  },
  (e: unknown) => {
    if (!(e instanceof Unusable) && !(e as NodeJS.ErrnoException).code) {
      note(`Something went wrong inside Known Answer ${version}, which is a fault worth reporting:`);
      note(e instanceof Error ? (e.stack ?? e.message) : String(e));
    } else note((e as Error).message);
    process.exitCode = 2;
  },
);
