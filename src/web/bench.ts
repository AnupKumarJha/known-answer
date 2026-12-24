/** Runs one exercise in the page: the printed answers and the AI's tests, on the formula with one mistake or none. */
import type { Printed } from '../../data/printed.ts';
import { agrees, type Check, type Value } from '../core/check.ts';
import { type Bench, type Measurement, measure, SEED } from '../core/measure.ts';
import { type Mistake, planMistakes, type Site } from '../core/mistakes.ts';
import { type Lookup, next } from '../core/next.ts';
import { Mt19937, shuffle } from '../core/random.ts';
import { Switch } from '../core/switch.ts';
import { failing, miniVitest } from './mini-vitest.ts';

export interface Program {
  make: (ka: Switch, require: (id: string) => unknown) => { target: (...values: unknown[]) => number };
  sites: Site[];
  source: string;
}

/** What stands at one place instead of what the source says. */
export type Change = Pick<Mistake, 'site' | 'to' | 'was' | 'now'> & { kind?: Mistake['kind'] };

export interface CellAnswer {
  agrees: boolean;
  code: Value;
}

export interface Run {
  cells: CellAnswer[];
  /** Names of the AI's tests, in order, and which of them fail. */
  tests: string[];
  failed: Set<number>;
  disagree: number;
  /** Why nothing noticed. Only set when both lists missed the change. */
  unnoticed?: 'never-run' | 'no-change' | 'within-tolerance';
}

/** NaN is how these formulas decline to answer. */
const answer = (value: number): Value => (Number.isNaN(value) ? 'refuses' : value);

export class Exercise {
  readonly program: Program;
  readonly printed: readonly Printed[];
  readonly mistakes: Mistake[];
  private readonly order: Mistake[];
  private drawn = 0;
  private readonly right: Run;

  constructor(program: Program, printed: readonly Printed[]) {
    this.program = program;
    this.printed = printed;
    this.mistakes = planMistakes(program.sites);
    this.order = shuffle(this.mistakes, new Mt19937(SEED));
    this.right = this.run();
  }

  private load(ka: Switch) {
    const { tests, api } = miniVitest();
    const { target } = this.program.make(ka, () => api);
    return { tests, target };
  }

  run(change?: Change): Run {
    const ka = new Switch(this.program.sites.length, change?.site, change?.to);
    const { tests, target } = this.load(ka);
    const cells = this.printed.map((p): CellAnswer => {
      const code = answer(target(...Object.values(p.inputs)));
      return { code, agrees: agrees(p, code) };
    });
    const failed = new Set(failing(tests));
    const run: Run = {
      cells,
      tests: tests.map((t) => t.name),
      failed,
      disagree: cells.filter((c) => !c.agrees).length,
    };
    if (change && run.disagree === 0 && failed.size === 0) {
      const moved = cells.some((c, i) => !Object.is(c.code, this.right.cells[i]?.code));
      run.unnoticed = !ka.seen[change.site] ? 'never-run' : moved ? 'within-tolerance' : 'no-change';
    }
    return run;
  }

  /** The next mistake of a fixed, shuffled order. The clock has no part in it. */
  another(than?: Change): Mistake {
    for (;;) {
      const m = this.order[this.drawn++ % this.order.length] as Mistake;
      if (m.site !== than?.site || m.now !== than.now) return m;
    }
  }

  /** The same two lists as the engine's own benches. */
  benches(): { printed: Bench; tests: Bench } {
    const source = { title: 'printed table', where: '', url: '' };
    const { sites } = this.program;
    return {
      printed: {
        sites,
        load: (ka) => {
          const { target } = this.load(ka);
          return this.printed.map(
            (p, i): Check => ({
              ...p,
              id: String(i),
              claim: p.printed,
              source,
              run: () => answer(target(...Object.values(p.inputs))),
            }),
          );
        },
      },
      tests: {
        sites,
        load: (ka) =>
          this.load(ka).tests.map(
            (t, i): Check => ({
              id: String(i),
              claim: t.name,
              source,
              expected: true,
              run: () => {
                t.run();
                return true;
              },
            }),
          ),
      },
    };
  }

  /** Plants every mistake against both lists. Pauses now and then so that the page stays alive. */
  async all(): Promise<{ printed: Measurement; tests: Measurement }> {
    const benches = this.benches();
    let last = performance.now();
    const onRow = async () => {
      if (performance.now() - last < 40) return;
      await new Promise((done) => setTimeout(done, 0));
      last = performance.now();
    };
    return {
      printed: await measure(benches.printed, { onRow }),
      tests: await measure(benches.tests, { onRow }),
    };
  }

  /** Which printed answers to look up first, so that the fewest of them notice the most. */
  lookups(m: Measurement): Lookup[] {
    return next(
      m.rows.map((r) => r.noticedBy.map(Number)),
      this.printed.map((_, i) => ({ cell: i })),
    );
  }
}

/** `5:18/0.6125`: the place and what stands there. Short enough to send to somebody. */
export const address = (sites: readonly Site[], change: Change): string => {
  const site = sites[change.site] as Site;
  return `${site.line}:${site.column}/${encodeURIComponent(change.now)}`;
};

/** The opposite. Anything that does not fit this formula gives nothing. */
export function fromAddress(exercise: Exercise, text: string): Change | undefined {
  const [, line, column, coded = ''] = /^(\d+):(\d+)\/(.+)$/.exec(text) ?? [];
  let now: string;
  try {
    now = decodeURIComponent(coded);
  } catch {
    return undefined;
  }
  const site = exercise.program.sites.find((s) => s.line === Number(line) && s.column === Number(column));
  if (!site || !now) return undefined;
  return exercise.mistakes.find((m) => m.site === site.id && m.now === now) ?? typed(site, now);
}

const NUMBER = /^[-+−]?(\d+\.?\d*|\.\d+)(e[-+−]?\d+)?$/i;

/** A number that somebody typed over a number of the source. Nothing if it is no number, or if it changes nothing. */
export function typed(site: Site, text: string): Change | undefined {
  const plain = text.trim();
  if (site.place !== 'number' || !NUMBER.test(plain)) return undefined;
  const to = Number(plain.replaceAll('−', '-'));
  if (!Number.isFinite(to) || to === Number(site.text)) return undefined;
  return { site: site.id, to, was: site.text, now: plain };
}
