import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { root } from './exercises.ts';

const base = mkdtempSync(join(tmpdir(), 'known-answer-'));
afterAll(() => rmSync(base, { recursive: true, force: true }));
const MAIN = resolve(root, 'src/cli/main.ts');

function call(cwd: string, ...args: string[]) {
  const r = spawnSync(process.execPath, [MAIN, ...args], { cwd, encoding: 'utf8' });
  return { code: r.status, out: r.stdout, err: r.stderr };
}
let n = 0;
/** A folder with a list whose checks have these ways of running, and expect these values. */
function project(
  runs: { run: object; expected?: unknown; [field: string]: unknown }[],
  files = {},
  more = {},
) {
  const at = join(base, `project ${++n}`);
  mkdirSync(at);
  const checks = runs.map((r, i) => ({
    id: `c${i}`,
    claim: `claim ${i}`,
    source: { title: 'T', where: `line ${i}`, url: 'https://example.org/' },
    expected: 5,
    ...r,
  }));
  const list = { knownAnswers: 1, groups: [{ id: 'g', title: 'G', about: '', checks }], ...more };
  writeFileSync(join(at, 'known-answers.json'), JSON.stringify(list));
  for (const [name, text] of Object.entries(files)) writeFileSync(join(at, name), text as string);
  return at;
}
const command = (code: string, more = {}) => ({ run: { command: [process.execPath, '-e', code], ...more } });

describe('from an empty folder', { timeout: 60_000 }, () => {
  const at = join(base, 'un dossier été');
  beforeAll(() => mkdirSync(at));

  it('explains itself and asks for a list', () => {
    expect(call(at).out).toMatch(/known-answer <command> \[list\]/);
    expect(call(at, '--version').out.trim()).toBe(
      JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')).version,
    );
    expect(call(at, 'run')).toMatchObject({ code: 2, out: '' });
    expect(call(at, 'run').err).toMatch(/There is no list here.*known-answer init/);
  });

  it('init, run, lint, plant, next, say and page work one after the other', () => {
    expect(call(at, 'init').code).toBe(0);
    expect(call(at, 'init')).toMatchObject({ code: 2 });
    expect(call(at, 'run')).toMatchObject({
      code: 0,
      out: expect.stringMatching(/printed -19, code -19\.4\n1 of 1/),
    });
    expect(call(at, 'lint').code).toBe(0);

    const plant = call(at, 'plant', '--out', 'report.json', '--inspect', '5');
    expect(plant.out).toMatch(/84 mistakes planted[\s\S]*noticed 34 of 84: 40% \(95% interval 31% to 51%/);
    expect(plant.out).toMatch(/line 3 .* 11 of 14\n[\s\S]*line 5 .* 39 of 61/);
    expect(call(at, 'plant', '--inspect', '5').err).toMatch(/already here/);
    expect(call(at, 'plant', '--at-least', '30%').code).toBe(0);
    expect(call(at, 'plant', '--at-least', '0.9').code).toBe(1);

    const file = join(at, 'unnoticed-to-read.json');
    const toRead = JSON.parse(readFileSync(file, 'utf8'));
    expect(toRead.mistakes).toHaveLength(5);
    toRead.mistakes[0].finding = 'needs-a-check';
    toRead.mistakes[1].finding = 'cannot-matter';
    writeFileSync(file, JSON.stringify(toRead));
    const say = call(at, 'say', '--report', 'report.json', '--inspected', 'unnoticed-to-read.json').out;
    expect(say).toMatch(
      /2 of the 50 unnoticed mistakes were read: 1 can never change an answer, 1 needs another check/,
    );
    expect(say).toMatch(/It does not show that the code is right\. Known Answer/);
    expect(call(at, 'say', '--report', 'report.json', '--format', 'md').out).toMatch(/^## What the checks/);

    const next = call(at, 'next').out;
    expect(next).toMatch(/1\. tempF -40, windMph 10 .*28 more mistakes \(62 of 84\)/);
    expect(next).toMatch(
      /3\. tempF 15, windMph 30 .*\(72\)[\s\S]*12 mistakes are out of its reach, 9 of them on line 3/,
    );
    expect(next).not.toMatch(/the code says -/);
    expect(call(at, 'next', '--show', '--limit', '1').out).toMatch(/the code says -65\.5/);

    expect(call(at, 'page', '--report', 'report.json').code).toBe(0);
    const html = readFileSync(join(at, 'proof.html'), 'utf8');
    const script = /<script>([\s\S]*)<\/script>/.exec(html)?.[1] as string;
    expect(html).toContain(createHash('sha256').update(script).digest('base64'));
    expect(html).toContain('noticed 34 of 84');
    expect(html).not.toMatch(/<(?:link|img|iframe|script src)/);
  });
});

describe('a check that is a command', { timeout: 60_000 }, () => {
  const run = (check: object) => {
    const r = call(project([check as { run: object }]), 'run', '--json');
    return JSON.parse(r.out).results[0];
  };
  it.each([
    ['the only number', command('console.log("chill = 5 degrees")')],
    ['the one "find" captures', command('console.log("a 1\\nb = 5.0")', { find: 'b = (\\S+)' })],
    ['a mark at the start and CRLF', command('process.stdout.write("\\uFEFF5\\r\\n")')],
    ['what it was given to read', command('process.stdin.pipe(process.stdout)', { stdin: '5' })],
    ['words', { ...command('console.log("  low  ")'), expected: 'low' }],
    ['a refusal', { ...command('process.exit(1)'), expected: 'refuses' }],
    ['a refusal without a number', { ...command('console.log("too cold")'), expected: 'refuses' }],
    ['a refusal in words', { ...command('console.log("NA")'), expected: 'refuses' }],
  ])('reads %s', (_, check) => expect(run(check).verdict).toBe('match'));

  it.each([
    ['fails', command('console.error("no licence"); process.exit(4)'), /exit code 4: no licence/],
    ['prints two numbers', command('console.log(5, 6)'), /holds 2 numbers \(5, 6\).*"find"/],
    ['prints no number', command('console.log("done")'), /done/],
    ['prints a thousands comma', command('console.log("1,059.254")'), /thousands comma/],
    [
      'never ends',
      command('setInterval(() => {}, 1000)', { seconds: 0.5 }),
      /still running after 0.5 seconds/,
    ],
    ['is not there', { run: { command: ['no-such-program-here'] } }, /"no-such-program-here" was not found/],
    [
      'is not there to refuse',
      { run: { command: ['no-such-program-here'] }, expected: 'refuses' },
      /not found/,
    ],
  ])('that %s is an error that says so', (_, check, message) => {
    const result = run(check);
    expect(result.verdict).toBe('error');
    expect(result.error).toMatch(message);
  });

  it('cannot have mistakes planted in it, and --dry starts nothing', () => {
    const at = project([command('require("fs").writeFileSync("started", "")')]);
    expect(call(at, 'run', '--dry').out).toMatch(/starts .*writeFileSync[\s\S]*Nothing was started/);
    expect(existsSync(join(at, 'started'))).toBe(false);
    expect(call(at, 'plant')).toMatchObject({ code: 2, err: expect.stringMatching(/starts a program/) });
  });
});

describe('a check that calls JavaScript or TypeScript', { timeout: 120_000 }, () => {
  it('picks a part of the answer, keeps its arguments and waits for a promise', () => {
    const files = {
      'a.ts': `import { half } from './b.ts';
export const sorted = async (list: number[]): Promise<{ all: number[] }> => ({ all: list.sort((a, b) => a - b).map((x) => x * half) });
export const none = () => undefined;`,
      'b.ts': 'export const half: number = 0.5;',
    };
    const run = { js: 'a.ts#sorted', args: [[30, 10, 20]], pick: 'all.0' };
    const at = project([{ run }, { run: { js: 'a.ts#none' }, expected: 'refuses' }], files, {
      code: ['*.ts'],
    });
    expect(call(at, 'run').code).toBe(0);
    const report = JSON.parse(call(at, 'plant', '--json').out);
    expect(report.files.map((f: { file: string }) => f.file)).toEqual(['a.ts', 'b.ts']);
  });

  it('survives a mistake that hangs, ends the process or prints', () => {
    const files = {
      'a.js': `console.log('noise');
export function f(n) { if (n > 90) process.exit(0); let i = 0; while (i !== n) { try { i += 1; } catch {} } return i; }`,
    };
    const at = project([{ run: { js: 'a.js#f', args: [5] } }], files);
    const { out, code } = call(at, 'plant', '--json');
    expect(code).toBe(0);
    expect(JSON.parse(out).mistakes.noticed).toBeGreaterThan(3);
  });

  it.each([
    [{ run: { js: 'a.js#g' } }, /has no function named g|No matching export/],
    [{ run: { js: 'gone.js#f' } }, /There is no file gone\.js/],
    [{ run: { js: 'a.js#f' }, tolerence: 1 }, /no field "tolerence".*"tolerance"/],
    [{ run: { js: 'a.js#f' }, tolerance: 0.5 }, /no "toleranceReason"/],
  ])('says what is wrong with %j', (check, message) => {
    const r = call(project([check], { 'a.js': 'export const f = () => 5;' }), 'run');
    expect(r.code).toBe(2);
    expect(r.err).toMatch(message);
    expect(r.err).not.toMatch(/fault worth reporting/);
  });

  it('stops planting when a check already fails', () => {
    const at = project([{ run: { js: 'a.js#f' }, expected: 6 }], { 'a.js': 'export const f = () => 5;' });
    expect(call(at, 'run').code).toBe(1);
    expect(call(at, 'plant')).toMatchObject({ code: 2, err: expect.stringMatching(/1 check already fails/) });
  });
});

describe('words on the command line', () => {
  it.each([
    [['fly'], /There is no command "fly"/],
    [['run', '--max', '3'], /"run" does not take --max/],
    [['plant', '--max', 'many'], /--max needs a whole number/],
    [['plant', '--at-least', '7'], /between 0 and 1/],
    [['say', '--format', 'pdf'], /text, md or json/],
    [['run', 'nothing.json'], /There is no file nothing\.json/],
  ])('%j is refused with a reason', (args, message) => {
    const r = call(base, ...args);
    expect(r.code).toBe(2);
    expect(r.err).toMatch(message);
  });
});

it('runs this project’s own list, and a page of it', { timeout: 60_000 }, () => {
  expect(call(root, 'run', 'src/proof/checks.ts').out).toMatch(/82 of 84 published values match/);
  const out = join(base, 'own.html');
  expect(call(root, 'page', 'src/proof/checks.ts', '--out', out).out).toMatch(/84 checks will run again/);
});
