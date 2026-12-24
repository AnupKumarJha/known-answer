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

describe('a list that would mislead', { timeout: 60_000 }, () => {
  const js = { run: { js: 'm.js#f' } };
  const code = (answer: string) => ({ 'm.js': `export const f = () => ${answer};` });
  const small = { tolerance: 0.00005, toleranceReason: 'four decimals' };

  it('with two digits swapped while typing is never called a match', () => {
    const at = project([{ ...js, ...small, printed: '0.0957', expected: 0.0975 }], code('0.0975'));
    const run = call(at, 'run');
    expect(run.code).toBe(1);
    expect(run.out).toMatch(/ERROR .*"printed" is 0\.0957 and "expected" is 0\.0975/);
    expect(run.out).toMatch(/0 of 1 published value matches/);
    expect(call(at, 'lint')).toMatchObject({ code: 1, out: expect.stringMatching(/not-the-printed-value/) });
    for (const command of ['plant', 'say'])
      expect(call(at, command)).toMatchObject({ code: 2, err: expect.stringMatching(/not the same number/) });
  });
  it('may compare in another unit when it says how, and is asked about it', () => {
    const converted = { printed: '9.57', expected: 0.0957, conversion: 'the table prints percent' };
    const at = project([{ ...js, ...small, ...converted }], code('0.0957'));
    expect(call(at, 'run')).toMatchObject({
      code: 0,
      out: expect.stringMatching(/printed 9\.57, code 0\.09570\n +compared with 0\.0957: the table/),
    });
    expect(call(at, 'lint').out).toMatch(/look {3}not-the-printed-value/);
  });
  it('with a stated difference still fails when the code moves', () => {
    const stated = { ...js, expected: 4, knownDifference: 'the source rounds up' };
    const run = (answer: string, changes: object) =>
      call(project([{ ...stated, ...changes }], code(answer)), 'run');
    expect(run('3', {})).toMatchObject({ code: 2, err: expect.stringMatching(/needs "codeGives"/) });
    expect(run('3', { codeGives: 3 })).toMatchObject({
      code: 0,
      out: expect.stringMatching(
        /differs claim 0 .*\n +off by 1, and 0 is allowed\.\n +the source rounds up/,
      ),
    });
    expect(run('9999', { codeGives: 3 })).toMatchObject({
      code: 1,
      out: expect.stringMatching(/off by 10000, .*\n +The stated reason explains an answer of 3,/),
    });
  });
  it.each(['-19', '0,141827'])('with the number %s in quotes is refused with the reason', (expected) => {
    const at = project([{ ...js, expected }], code('-19'));
    for (const command of ['run', 'lint'])
      expect(call(at, command)).toMatchObject({
        code: 2,
        err: expect.stringMatching(/must be a number without quotes/),
      });
  });
});

describe('code that never ends', { timeout: 60_000 }, () => {
  const files = {
    'm.js': 'export function f(x) { while (x) {} return 5; }',
    'loads.js': 'while (true) {}\nexport const f = () => 5;',
  };
  const endless = { js: 'm.js#f', args: [1], seconds: 0.5 };
  it('is named by run, which still runs the other checks', () => {
    const at = project(
      [{ run: { js: 'm.js#f', args: [0] } }, { run: endless }, { run: { js: 'm.js#f', args: [0] } }],
      files,
    );
    const { out, code } = call(at, 'run', '--json');
    const { results } = JSON.parse(out);
    expect(code).toBe(1);
    expect(results.map((r: { verdict: string }) => r.verdict)).toEqual(['match', 'error', 'match']);
    expect(results[1].error).toBe(
      'The code was still running after 0.5 seconds, so it was stopped. Allow it more with "seconds".',
    );
  });
  it('is named by plant, and is not started in the page', () => {
    const at = project([{ run: { js: 'm.js#f', args: [0] } }, { run: endless }], files);
    expect(call(at, 'plant')).toMatchObject({
      code: 2,
      err: expect.stringMatching(/The code of c1 was still running after 0\.5 seconds/),
    });
    expect(call(at, 'page').out).toMatch(/1 check will run again .*1 check of these cannot run/);
  });
});

describe('the page', { timeout: 60_000 }, () => {
  it('shows every text of the list as text', () => {
    const nasty = `<script>alert(1)</script><img src=x onerror="alert(2)">'"&`;
    const at = project(
      [
        {
          run: { js: 'm.js#f' },
          claim: nasty,
          source: { title: nasty, where: nasty, url: `https://example.org/"><script>alert(3)</script>` },
          unit: nasty,
          printed: nasty,
          tolerance: 1,
          toleranceReason: nasty,
          conversion: nasty,
          expected: 7,
          knownDifference: nasty,
          codeGives: 5,
        },
        {
          run: { js: 'm.js#g' },
          expected: 'low',
          claim: nasty,
          source: { title: nasty, where: nasty, url: 'javascript:alert(4)' },
        },
      ],
      { 'm.js': `export const f = () => 5; export const g = () => ${JSON.stringify(nasty)};` },
    );
    const list = JSON.parse(readFileSync(join(at, 'known-answers.json'), 'utf8'));
    Object.assign(list.groups[0], { title: nasty, about: nasty });
    writeFileSync(join(at, 'known-answers.json'), JSON.stringify(list));
    expect(call(at, 'page').code).toBe(0);
    const html = readFileSync(join(at, 'proof.html'), 'utf8');
    const outside = html.replace(/<script>\(\(\)=>\{[\s\S]*<\/script>(?=<\/body>)/, '');
    expect(outside).toContain('&lt;script&gt;alert(1)&lt;/script&gt;&lt;img src=x onerror=&quot;');
    expect(outside).not.toMatch(/<script|<img|href="javascript/i);
    expect(html.match(/<\/script/gi)).toHaveLength(1);
  });
  it('names a commit only when the commit holds the code that ran', () => {
    const at = project([{ run: { js: 'm.js#f' } }], {
      'm.js': "import { five } from './five.js'; export const f = () => five;",
      'five.js': 'export const five = 5;',
    });
    const git = (...args: string[]) =>
      spawnSync(
        'git',
        ['-c', 'user.name=T', '-c', 'user.email=t@example.org', '-c', 'commit.gpgsign=false', ...args],
        { cwd: at },
      );
    const recorded = () => {
      call(at, 'page');
      return /Recorded on [^<]*? by known-answer/.exec(readFileSync(join(at, 'proof.html'), 'utf8'))?.[0];
    };
    git('init', '-q');
    git('commit', '-qm', 'nothing', '--allow-empty');
    expect(recorded()).not.toMatch(/commit/);
    git('add', '-A');
    git('commit', '-qm', 'all');
    expect(recorded()).toMatch(/ at commit [0-9a-f]{7,} by/);
    writeFileSync(join(at, 'five.js'), 'export const five = 5.0;');
    expect(recorded()).toMatch(/ with uncommitted changes since commit [0-9a-f]{7,} by/);
  });
});

it('--at-least accepts exactly the share that was asked for', { timeout: 60_000 }, () => {
  const at = project([{ run: { js: 'm.js#f', args: [2] } }], {
    'm.js': 'export const f = (x) => (x > 50 ? 0 : x * 2.5);',
  });
  const { noticed, planted } = JSON.parse(call(at, 'plant', '--json').out).mistakes;
  expect(noticed).toBeGreaterThan(0);
  expect(noticed).toBeLessThan(planted);
  expect(call(at, 'plant', '--at-least', String(noticed / planted)).code).toBe(0);
  expect(call(at, 'plant', '--at-least', String((noticed + 0.5) / planted)).code).toBe(1);
});
