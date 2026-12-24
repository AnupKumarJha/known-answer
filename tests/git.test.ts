import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';
import { commitOf, holdsValue, readHistory, readRepository } from '../src/cli/git.ts';
import type { Check } from '../src/core/check.ts';
import { lint } from '../src/core/lint.ts';
import { source } from './exercises.ts';

const made: string[] = [];
const folder = () => {
  const path = mkdtempSync(join(tmpdir(), 'known answer é '));
  made.push(path);
  return path;
};
afterAll(() => {
  for (const path of made) rmSync(path, { recursive: true, force: true });
});

/** Git with nothing of the user's own settings, so that signing or hooks cannot interfere. */
const git = (cwd: string, ...args: string[]) =>
  execFileSync(
    'git',
    ['-c', 'user.name=Test', '-c', 'user.email=test@example.org', '-c', 'commit.gpgsign=false', ...args],
    {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      env: { ...process.env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_SYSTEM: '/dev/null' },
    },
  ).trim();
const commit = (cwd: string, files: Record<string, string>) => {
  for (const [name, text] of Object.entries(files)) writeFileSync(join(cwd, name), text);
  git(cwd, 'add', '-A');
  git(cwd, 'commit', '-qm', 'x');
  return git(cwd, 'rev-parse', 'HEAD').slice(0, 7);
};
const check = (id: string, expected: number, printed?: string): Check => ({
  id,
  claim: id,
  source,
  expected,
  printed,
  run: () => expected,
});
const list = (checks: Check[]) =>
  `${JSON.stringify(
    checks.map((c) => ({ id: c.id, printed: c.printed, expected: c.expected })),
    null,
    1,
  )}\n`;

describe('the history of a list', () => {
  const a = check('first', -19, '-19');
  const b = check('second', 2.5, '2.50');
  const files = (at: string, name = 'list.json') => [[join(at, name)], [join(at, 'code.js')]] as const;

  it('tells values that came with the code from values that came later', () => {
    const at = folder();
    git(at, 'init', '-q');
    const one = commit(at, { 'list.json': list([a]), 'code.js': '1' });
    const two = commit(at, { 'list.json': list([a, b]) });
    const history = readHistory([a, b], ...files(at));
    expect(history).toMatchObject({
      usable: true,
      valueFirstSeen: { first: one, second: two },
      codeAdded: { 'code.js': one },
    });
    const { findings } = lint([{ id: 'g', title: 'G', about: '', checks: [a, b] }], { history });
    expect(findings.filter((f) => f.rule === 'same-commit').map((f) => f.checks)).toEqual([['first']]);
  });

  it('follows a list that was renamed', () => {
    const at = folder();
    git(at, 'init', '-q');
    const one = commit(at, { 'old.json': list([a, b]), 'code.js': '1' });
    git(at, 'mv', 'old.json', 'list.json');
    git(at, 'commit', '-qm', 'rename');
    expect(readHistory([a, b], ...files(at)).valueFirstSeen).toEqual({ first: one, second: one });
  });

  it('says why it cannot tell: no repository, not committed, shallow', () => {
    const at = folder();
    writeFileSync(join(at, 'list.json'), list([a]));
    writeFileSync(join(at, 'code.js'), '1');
    expect(readHistory([a], ...files(at)).whyNot).toMatch(/not in a git repository/);
    git(at, 'init', '-q');
    git(at, 'commit', '-qm', 'empty', '--allow-empty');
    expect(readHistory([a], ...files(at)).whyNot).toMatch(/not committed yet/);
    commit(at, {});
    commit(at, { 'code.js': '2' });
    const copy = join(folder(), 'copy');
    git(at, 'clone', '-q', '--depth', '1', pathToFileURL(at).href, copy);
    expect(readHistory([a], ...files(copy)).whyNot).toMatch(/shallow clone/);
  });

  it('does not take -19 for a part of -196 or -19.5', () => {
    for (const text of ['-196', '-19.5', '5-19', 'x-190', '119', '1.-19']) {
      expect(holdsValue(text, a), text).toBe(false);
    }
    for (const text of ['"-19"', 'expected: -19,', '[-19]', '-19.'])
      expect(holdsValue(text, a), text).toBe(true);
    expect(holdsValue('2.5', b)).toBe(true);
    expect(holdsValue('2.51 12.5', b)).toBe(false);
  });

  it('finds the addresses of this project in git, npm and Python files', () => {
    const at = folder();
    git(at, 'init', '-q');
    git(at, 'remote', 'add', 'origin', 'git@github.com:me/tool.git');
    writeFileSync(join(at, 'package.json'), '{"name":"tool","repository":"github:me/other"}');
    writeFileSync(
      join(at, 'pyproject.toml'),
      '[project.urls]\nHome = "https://tool.example"\n[tool.x]\na = "b"\n',
    );
    mkdirSync(join(at, 'sub'));
    expect(readRepository(join(at, 'sub')).urls.sort()).toEqual([
      'git@github.com:me/tool.git',
      'https://github.com/me/other',
      'https://tool.example',
      'https://www.npmjs.com/package/tool',
    ]);
  });
});

describe('the commit that a page names', () => {
  it('is named only when it holds the files, and says when they have changed since', () => {
    const at = folder();
    const files = ['list.json', 'code.js'].map((f) => join(at, f));
    writeFileSync(join(at, 'list.json'), '1');
    writeFileSync(join(at, 'code.js'), '1');
    expect(commitOf(files)).toBeUndefined();
    git(at, 'init', '-q');
    const first = commit(at, { 'readme.md': '1', 'page.html': '1' });
    expect(commitOf(files)).toEqual({ commit: first, changed: false });

    writeFileSync(join(at, 'readme.md'), '2');
    writeFileSync(join(at, 'page.html'), '2');
    expect(commitOf(files)?.changed).toBe(false);
    // A list that starts programs: any file may be one of them, but not the page itself.
    expect(commitOf(files, join(at, 'page.html'))?.changed).toBe(true);
    git(at, 'checkout', '-q', 'readme.md');
    expect(commitOf(files, join(at, 'page.html'))?.changed).toBe(false);

    writeFileSync(join(at, 'code.js'), '2');
    expect(commitOf(files)).toEqual({ commit: first, changed: true });
    git(at, 'add', '-A');
    expect(commitOf(files)?.changed).toBe(true);
  });
  it('is left out for files that a repository around them does not hold', () => {
    const at = folder();
    git(at, 'init', '-q');
    commit(at, { 'other.txt': '1' });
    mkdirSync(join(at, 'mine'));
    writeFileSync(join(at, 'mine', 'list.json'), '1');
    expect(commitOf([join(at, 'mine', 'list.json')])).toBeUndefined();
  });
});
