/**
 * A stand-in for the small part of Vitest that the AI-written test files in study/ use, so that they can run in a
 * browser. Anything they do not use is an error, never a silent pass. tests/mini-vitest.test.ts compares it with
 * counts made by Vitest itself on all 51 files.
 */

export interface CollectedTest {
  name: string;
  /** Throws when the test fails. */
  run: () => void;
}

type Body = (...values: unknown[]) => void;
type Define = ((name: string, body: Body) => void) & {
  each: (rows: readonly unknown[]) => (name: string, body: Body) => void;
};

const MATCHERS: Record<string, (actual: unknown, wanted: unknown, digits?: unknown) => boolean> = {
  toBe: (a, b) => Object.is(a, b),
  toBeCloseTo: (a, b, digits = 2) => {
    const [x, y] = [a as number, b as number];
    if (Math.abs(x) === Number.POSITIVE_INFINITY && x === y) return true;
    return Math.abs(y - x) < 10 ** -(digits as number) / 2;
  },
  toBeNaN: (a) => Number.isNaN(a),
  toBeGreaterThan: (a, b) => (a as number) > (b as number),
  toBeLessThan: (a, b) => (a as number) < (b as number),
  toBeLessThanOrEqual: (a, b) => (a as number) <= (b as number),
};
/** Names this stand-in knows. The site's build refuses a reply that uses any other. */
export const KNOWN = { matchers: Object.keys(MATCHERS), functions: ['describe', 'it', 'expect'] };

/** Fills `%d`, `%s` and `$field` in a test's name from its row, as Vitest does. */
function title(template: string, row: unknown): string {
  const values = Array.isArray(row) ? row : [row];
  let next = 0;
  return template
    .replace(/\$(\w+)/g, (all, field: string) => {
      const value = (row as Record<string, unknown> | null)?.[field];
      return value === undefined ? all : String(value);
    })
    .replace(/%([sdfi%])/g, (_, mark: string) => (mark === '%' ? '%' : String(values[next++])));
}

const spread = (row: unknown): unknown[] => (Array.isArray(row) ? row : [row]);

/** A fresh `describe`, `it` and `expect`, and the list that the test file fills when it is loaded. */
export function miniVitest(): { tests: CollectedTest[]; api: Record<string, unknown> } {
  const tests: CollectedTest[] = [];
  const path: string[] = [];

  const withEach = (define: (name: string, body: Body) => void): Define =>
    Object.assign(define, {
      each: (rows: readonly unknown[]) => (name: string, body: Body) => {
        for (const row of rows) define(title(name, row), () => body(...spread(row)));
      },
    });
  const it = withEach((name, body) => {
    tests.push({ name: [...path, name].join(' > '), run: () => body() });
  });
  const describe = withEach((name, body) => {
    path.push(name);
    body();
    path.pop();
  });

  const expect = (actual: unknown) => {
    const assertion = (wanted: boolean): object =>
      new Proxy(
        {},
        {
          get(_, name: string) {
            if (name === 'not') return assertion(!wanted);
            const matcher = MATCHERS[name];
            if (!matcher) throw new Error(`This stand-in has no ${name}.`);
            return (...args: [unknown, unknown?]) => {
              if (matcher(actual, ...args) !== wanted)
                throw new Error(
                  `expected ${actual}${wanted ? '' : ' not'} ${name} ${args.join(', ')}`.trim(),
                );
            };
          },
        },
      );
    return assertion(true);
  };
  return { tests, api: { describe, it: Object.assign(it, { todo: () => {} }), test: it, expect } };
}

/** Runs collected tests and says which fail. */
export function failing(tests: readonly CollectedTest[]): number[] {
  return tests.flatMap((test, i) => {
    try {
      test.run();
      return [];
    } catch {
      return [i];
    }
  });
}

/** The test file inside a model's reply: what stands between the first fence and the next one. */
export function testFileIn(reply: string): string {
  const file = /```\w*\r?\n([\s\S]*?)\r?\n```/.exec(reply)?.[1];
  if (file === undefined) throw new Error('This reply holds no code block.');
  return `${file}\n`;
}
