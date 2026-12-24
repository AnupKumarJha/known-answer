/** Scores the 48 mistake-first cases in the page, the way they were scored with Vitest itself. */
import { failing, miniVitest } from './mini-vitest.ts';

export interface Score {
  tests: number;
  /** Fails on the wrong code, passes on the correct code. */
  notices: number;
  /** Passes on the wrong code, fails on the correct code: it holds the wrong number in place. */
  defends: number;
  doesNotSee: number;
  broken: number;
}

type Program = (module: { exports: unknown }, require?: (id: string) => unknown) => void;
const load = (program: Program, require?: (id: string) => unknown) => {
  const module = { exports: {} as unknown };
  program(module, require);
  return module.exports;
};

export function score(tests: Program, wrong: Program, right: Program): Score {
  const failures = (code: Program) => {
    const { tests: found, api } = miniVitest();
    const formula = load(code);
    load(tests, (id) => (id === 'vitest' ? api : formula));
    return { count: found.length, failed: new Set(failing(found)) };
  };
  const onWrong = failures(wrong);
  const onRight = failures(right);
  const s: Score = { tests: onWrong.count, notices: 0, defends: 0, doesNotSee: 0, broken: 0 };
  for (let i = 0; i < onWrong.count; i++) {
    const [w, r] = [onWrong.failed.has(i), onRight.failed.has(i)];
    s[w ? (r ? 'broken' : 'notices') : r ? 'defends' : 'doesNotSee']++;
  }
  return s;
}
