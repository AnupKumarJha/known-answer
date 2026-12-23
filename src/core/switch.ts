/**
 * The switch that instrumented code talks to as `$ka`. The rewritten program holds places, not mistakes: each place
 * asks the switch what to do, and the switch answers as the source says everywhere except at one place.
 * Nothing is compiled while it runs, so the same build works under a strict content security policy.
 */
import { RADIANS_PER_DEGREE } from './mistakes.ts';

/** Thrown by the guard at the top of every loop once a mistake has made the loop run far too long. */
export class LoopLimit extends Error {
  constructor() {
    super('This loop ran far longer than it does in the unbroken code, so it was stopped.');
    this.name = 'LoopLimit';
  }
}

// biome-ignore lint/suspicious/noExplicitAny: the operands are whatever the instrumented program holds there.
type Operand = any;

const APPLY: Record<string, (a: Operand, b: Operand) => unknown> = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => a / b,
  '%': (a, b) => a % b,
  '**': (a, b) => a ** b,
  '<': (a, b) => a < b,
  '<=': (a, b) => a <= b,
  '>': (a, b) => a > b,
  '>=': (a, b) => a >= b,
  '===': (a, b) => a === b,
  '!==': (a, b) => a !== b,
  // biome-ignore lint/suspicious/noDoubleEquals: this is the program's own loose comparison.
  '==': (a, b) => a == b,
  // biome-ignore lint/suspicious/noDoubleEquals: as above.
  '!=': (a, b) => a != b,
};
const FUNCTIONS = Math as unknown as Record<string, (...args: number[]) => number>;

export class Switch {
  /** Loop turns allowed before the guard throws. */
  limit = Number.POSITIVE_INFINITY;
  ticks = 0;
  /** 1 for every place that has run. */
  readonly seen: Uint8Array;
  /** 1 for every place that turned out to hold text, where these mistakes make no sense. */
  readonly text: Uint8Array;
  readonly site: number;
  readonly to: number | string | undefined;

  constructor(places: number, site = -1, to?: number | string) {
    this.site = site;
    this.to = to;
    this.seen = new Uint8Array(places);
    this.text = new Uint8Array(places);
  }

  private at(i: number): boolean {
    this.seen[i] = 1;
    return i === this.site;
  }

  /** True where the brackets are to be left out. */
  s(i: number): boolean {
    return this.at(i);
  }
  /** A number. */
  n(i: number, value: number): number {
    return this.at(i) ? (this.to as number) : value;
  }
  /** An operation or comparison with two sides. */
  b(i: number, operator: string, left: Operand, right: Operand): unknown {
    const op = this.at(i) ? (this.to as string) : operator;
    if (typeof left === 'string' || typeof right === 'string') this.text[i] = 1;
    return (APPLY[op] as (a: Operand, b: Operand) => unknown)(left, right);
  }
  /** A leading minus. */
  u(i: number, value: Operand): Operand {
    return this.at(i) ? value : -value;
  }
  /** `&&` or `||`, with each side still evaluated only when needed. */
  l(i: number, operator: string, left: () => unknown, right: () => unknown): unknown {
    const op = this.at(i) ? this.to : operator;
    return op === '&&' ? left() && right() : left() || right();
  }
  /** The question of a `? :`. */
  t(i: number, test: unknown): unknown {
    return this.at(i) ? !test : test;
  }
  /** A function of Math. */
  m(i: number, name: string): (...args: number[]) => number {
    const f = this.at(i) ? (this.to as string) : name;
    return f === 'identity' ? (x) => x as number : (FUNCTIONS[f] as (...args: number[]) => number);
  }
  /** An angle on its way into or out of a trigonometric function. */
  k(i: number, angle: number): number {
    if (!this.at(i)) return angle;
    return this.to === 'to-radians' ? angle * RADIANS_PER_DEGREE : angle / RADIANS_PER_DEGREE;
  }
  /** An index held in a variable. */
  i(i: number, index: Operand): Operand {
    const here = this.at(i);
    if (typeof index !== 'number') {
      this.text[i] = 1;
      return index;
    }
    return here ? index + (this.to as number) : index;
  }
  /** The arguments of a call. */
  w(i: number, args: unknown[]): unknown[] {
    return this.at(i) ? [args[1], args[0], ...args.slice(2)] : args;
  }
  /** The guard at the top of every loop body. */
  g(): void {
    if (++this.ticks > this.limit) throw new LoopLimit();
  }
}
