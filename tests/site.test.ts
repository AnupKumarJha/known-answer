/** What the site shows is what the library answers. */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { kidneyEgfr, seaDepth, windChill } from '../data/printed.ts';
import { afterCorrectCode, csv, mistakeFirst, siteData, studyPapers } from '../scripts/exercise-plugin.ts';
import { toHtml } from '../scripts/markdown.ts';
import { runCheck } from '../src/core/check.ts';
import { address, Exercise, fromAddress, typed } from '../src/web/bench.ts';
import { score } from '../src/web/first.ts';
import { Head, PURPOSE } from '../src/web/shell.tsx';
import { announce } from '../src/web/totals.ts';
import { root } from './exercises.ts';

const plugin = siteData() as unknown as {
  load: (id: string) => Promise<string>;
  generateBundle: () => void;
};
/** A virtual module, loaded the way a page loads it. */
const page = async (name: string) =>
  import(`data:text/javascript,${encodeURIComponent(await plugin.load(`\0virtual:${name}`))}`);

const exercise = async (slug: string, printed: typeof windChill) => {
  const { default: make, sites, source } = await page(`exercise/${slug}`);
  return new Exercise({ make, sites, source }, printed);
};
const wind = await exercise('wind-chill', windChill);

describe('the running head', () => {
  /** The words of a piece of page in reading order. The head has no components inside, so no browser is needed. */
  const words = (node: unknown): string => {
    if (Array.isArray(node)) return node.map(words).join(' ');
    if (typeof node === 'string') return node;
    return words((node as { props?: { children?: unknown } } | null)?.props?.children ?? []);
  };
  it('says what the tool is for on the first page, straight after the name', () => {
    expect(words(Head({ here: 'Exercises' })).trim()).toMatch(new RegExp(`^Known Answer ${PURPOSE}`));
    for (const word of ['research code', 'published numbers', 'mistake']) expect(PURPOSE).toContain(word);
    // Two lines on a phone 360 px wide, measured in Chrome: 84 letters fit and 92 did not.
    expect(PURPOSE.length).toBeLessThanOrEqual(84);
  });
});

describe('the exercises', () => {
  it('open with the counts the page promises', async () => {
    const at = (e: Exercise, text: string) => {
      const run = e.run(fromAddress(e, text));
      return [run.disagree, run.cells.length, run.failed.size, run.tests.length];
    };
    expect(at(wind, '5:18/0.6125')).toEqual([40, 216, 6, 55]);
    expect(at(await exercise('sea-depth', seaDepth), '6:21/no minus')).toEqual([42, 56, 5, 30]);
    expect(at(await exercise('kidney-egfr', kidneyEgfr), '7:27/max')).toEqual([4, 10, 16, 44]);
    expect(at(wind, 'right')).toEqual([0, 216, 0, 55]);
  });

  it('agree with the engine about every single mistake', async () => {
    const { printed, tests } = await wind.all();
    wind.mistakes.forEach((m, i) => {
      const run = wind.run(m);
      expect(run.disagree, m.key).toBe(printed.rows[i]?.noticedBy.length);
      expect(run.failed.size, m.key).toBe(tests.rows[i]?.noticedBy.length);
      if (run.unnoticed) expect(run.unnoticed, m.key).toBe(printed.rows[i]?.outcome);
    });
    const [first, ...rest] = wind.lookups(printed);
    expect(windChill[first?.inputs.cell as number]?.inputs).toEqual({ tempF: 15, windMph: 30 });
    expect([first?.notices, rest.length]).toEqual([60, 3]);
  });

  it('show these shares on the study page', async () => {
    expect((await afterCorrectCode()).map((r) => [r.planted, r.tests, r.printed])).toEqual([
      [84, 84, 72],
      [170, 162, 162],
      [105, 105, 96],
    ]);
  });
});

describe('an address that holds a mistake', () => {
  it('leads back to the same mistake, for all of them', () => {
    for (const m of wind.mistakes) expect(fromAddress(wind, address(wind.program.sites, m))?.now).toBe(m.now);
  });
  it('is ignored when it fits nothing in the formula', () => {
    for (const bad of ['', '5:18', '5:18/', '9:9/1', '5:18/abc', '5:18/%E0%A4%A', '5:25/7', '5:18/Infinity'])
      expect(fromAddress(wind, bad), bad).toBeUndefined();
  });
  it('takes any number a person can type, and nothing else', () => {
    const site = wind.program.sites.find((s) => s.text === '0.6215');
    if (!site) throw new Error('no such place');
    expect(typed(site, ' 0.7 ')?.to).toBe(0.7);
    expect(typed(site, '−1e-3')?.to).toBe(-0.001);
    for (const bad of ['', '1,5', '0.6215', '.62150', 'NaN', '१.५', '1e999', '0x10', '1 2'])
      expect(typed(site, bad), bad).toBeUndefined();
  });
});

describe('the 48 mistake-first cases', () => {
  it('give in the page what Vitest gave', async () => {
    const { right, wrong, tests } = await page('mistake-first/run');
    const cases = mistakeFirst();
    expect(cases).toHaveLength(48);
    for (const c of cases) {
      const s = score(tests[c.id], wrong[c.id], right[c.formula]);
      expect([s.tests, s.doesNotSee, s.notices, s.defends, s.broken], c.id).toEqual([
        c.tests,
        c.doesNotSee,
        c.notices,
        c.defends,
        c.broken,
      ]);
    }
  });
});

describe('the numbers the documents quote', () => {
  it('are those of the report about the tool itself', () => {
    const { planted, noticed } = JSON.parse(
      readFileSync(resolve(root, 'docs/self-report.json'), 'utf8'),
    ).mistakes;
    const said = (n: number) => n.toLocaleString('en-GB');
    const read = (file: string) => readFileSync(resolve(root, file), 'utf8');
    expect(read('README.md')).toContain(`Of ${said(planted)} mistakes planted in its core`);
    expect(read('README.md')).toContain(`notice ${Math.round((100 * noticed) / planted)}%`);
    expect(read('docs/VALIDATION.md')).toContain(`${said(noticed)} of ${said(planted)} mistakes`);
    expect(read('ROADMAP.md')).toContain(said(planted - noticed));
  });
});

it('leaves the totals of a finished run where a script can read them', async () => {
  const source = { title: 'T', where: 'p. 1', url: 'https://example.org/' };
  const check = (answer: number, changes = {}) =>
    runCheck({ id: 'c', claim: 'c', source, expected: 5, run: () => answer, ...changes });
  const results = await Promise.all([
    check(5),
    check(5),
    check(6, { knownDifference: 'x', codeGives: 6 }),
    check(7),
    check(5, { printed: '6' }),
  ]);
  const html: { dataset: DOMStringMap } = { dataset: {} };
  announce(html, results);
  expect(JSON.parse(html.dataset.proof ?? '')).toEqual({ total: 5, match: 2, differs: 1, fail: 2 });
  announce(html);
  expect('proof' in html.dataset).toBe(false);
});

describe('papers and cases', () => {
  it('shows the third arm only when its numbers and its report are both there', () => {
    const real = existsSync(resolve(root, 'study/shared-author/RESULTS.json'));
    expect(studyPapers().sharedAuthor !== undefined).toBe(real);
    const invented = studyPapers('tests/fixtures/study');
    expect(invented.sharedAuthor?.report.title).toBe('An invented report');
    expect(invented.plan).toBeUndefined();
  });
  it('turns Markdown into HTML without letting any through', () => {
    const html = toHtml(readFileSync(resolve(root, 'tests/fixtures/study/shared-author/REPORT.md'), 'utf8'), {
      base: 'https://example.org/',
    });
    expect(html).not.toContain('<script>');
    expect(html).toContain('<strong>No such run was made.</strong>');
    expect(html).toContain('<th scope="row"><code>a * b</code></th><td>1</td>');
    expect(html).toContain('c &#124; d');
    expect(html).toContain('<li>two, over two lines</li>');
    expect(html).toContain('<a href="https://example.org/RULE.md">the rule</a> and <em>this</em>');
  });
  it('reads quoted fields', () => {
    expect(csv('a,b\r\n"1, ""2""",\r\n')).toEqual([{ a: '1, "2"', b: '' }]);
  });
  it.each([
    ['one', 1],
    ['nine', 9],
  ])('takes a list of %s', async (name, count) => {
    process.env.KNOWN_ANSWER_CASES = `tests/fixtures/cases/cases/${name}.json`;
    const files: string[] = [];
    const built = siteData() as unknown as { load: (id: string) => string; generateBundle: () => void };
    delete process.env.KNOWN_ANSWER_CASES;
    built.generateBundle.call({ emitFile: (f: { fileName: string }) => files.push(f.fileName) } as never);
    expect(files).toHaveLength(count);
    expect(files[0]).toBe('case-files/fixture-a/proof.js');
    expect(JSON.parse(built.load('\0virtual:cases').slice('export const cases = '.length, -1))).toHaveLength(
      count,
    );
  });
});
