import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { expect, it } from 'vitest';
import { runAll, summarise } from '../src/core/check.ts';
import { root } from './exercises.ts';

/** What is wrong with a list of cases, as cases/README.md describes it. The page itself has to cope with a module that does not load. */
function troubles(file: string): string[] {
  const { version, cases } = JSON.parse(readFileSync(file, 'utf8'));
  if (version !== 1 || !Array.isArray(cases)) return ['not version 1, or no list'];
  const wrong: string[] = [];
  const say = (bad: boolean, what: string) => void (bad && wrong.push(what));
  for (const [i, c] of cases.entries()) {
    const name = c.slug ?? `case ${i}`;
    say(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug ?? ''), `${name}: slug`);
    say(cases.findIndex((other) => other.slug === c.slug) !== i, `${name}: named twice`);
    for (const field of ['name', 'line'])
      say(typeof c[field] !== 'string' || !c[field].trim(), `${name}: ${field}`);
    for (const field of ['site', 'repo']) say(!/^https:\/\/\S+$/.test(c[field] ?? ''), `${name}: ${field}`);
    say(c.commit !== undefined && !/^[0-9a-f]{7,40}$/.test(c.commit), `${name}: commit`);
    const module = join(dirname(file), '..', c.module ?? '');
    say(!c.module?.endsWith('.js') || !existsSync(module), `${name}: module`);
    if (c.sha256 && existsSync(module))
      say(createHash('sha256').update(readFileSync(module)).digest('hex') !== c.sha256, `${name}: sha256`);
  }
  return wrong;
}
const FIXTURES = join(root, 'tests/fixtures/cases/cases');

it('finds nothing wrong with the released cases, and can run each of them', async () => {
  const list = join(root, 'cases/cases.json');
  expect(troubles(list)).toEqual([]);
  for (const c of JSON.parse(readFileSync(list, 'utf8')).cases) {
    const { groups } = await import(pathToFileURL(join(root, c.module)).href);
    expect(groups.flatMap((g: { checks: unknown[] }) => g.checks).length, c.slug).toBeGreaterThan(0);
    expect(c.sha256, c.slug).toMatch(/^[0-9a-f]{64}$/);
  }
});
it('quotes the totals of the cases in the README as they are', async () => {
  const total = { total: 0, match: 0, differs: 0, fail: 0 };
  const { cases } = JSON.parse(readFileSync(join(root, 'cases/cases.json'), 'utf8'));
  for (const c of cases) {
    const { groups } = await import(pathToFileURL(join(root, c.module)).href);
    const s = summarise(await runAll(groups));
    expect(s.fail + s.error, c.slug).toBe(0);
    total.total += s.total;
    total.match += s.match;
    total.differs += s.differs;
  }
  const readme = readFileSync(join(root, 'README.md'), 'utf8').replace(/\s+/g, ' ');
  expect(readme).toContain(
    `${total.match} of ${total.total} published values match, ${total.differs} differ with the reason shown, 0 fail`,
  );
}, 60_000);
it('finds nothing wrong with the form of the invented cases', () => {
  const lists = readdirSync(FIXTURES).filter((f) => f.endsWith('.json'));
  expect(lists.length).toBeGreaterThan(1);
  for (const f of lists) expect(troubles(join(FIXTURES, f)), f).toEqual([]);
});
it('says what is wrong with a careless entry', () => {
  const folder = mkdtempSync(join(tmpdir(), 'cases-'));
  const file = join(folder, 'cases.json');
  const entry = {
    slug: 'A b',
    name: ' ',
    line: 'x',
    site: 'http://x.org',
    repo: 'https://x.org/y',
    module: 'none.js',
  };
  writeFileSync(file, JSON.stringify({ version: 1, cases: [entry, entry] }));
  expect(troubles(file).slice(0, 5)).toEqual([
    'A b: slug',
    'A b: name',
    'A b: site',
    'A b: module',
    'A b: slug',
  ]);
  expect(troubles(file)).toContain('A b: named twice');
  rmSync(folder, { recursive: true });
});
