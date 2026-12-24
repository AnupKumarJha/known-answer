/** The modules that scripts/exercise-plugin.ts makes while the site is built. */
declare module 'virtual:exercise/*' {
  import type { Site } from '../core/mistakes.ts';
  import type { Switch } from '../core/switch.ts';

  /** Loads the formula and the AI's test file afresh, with one mistake switched on or none. */
  const make: (ka: Switch, require: (id: string) => unknown) => { target: (...values: unknown[]) => number };
  export default make;
  export const sites: Site[];
  export const source: string;
}
declare module 'virtual:reply/*' {
  const reply: string;
  export default reply;
}
declare module 'virtual:mistake-first' {
  export const cases: ReturnType<typeof import('../../scripts/exercise-plugin.ts').mistakeFirst>;
}
declare module 'virtual:mistake-first/run' {
  type Program = (module: { exports: unknown }, require?: (id: string) => unknown) => void;
  export const right: Record<string, Program>;
  export const wrong: Record<string, Program>;
  export const tests: Record<string, Program>;
  export const replies: Record<string, string>;
}
declare module 'virtual:study' {
  export const papers: ReturnType<typeof import('../../scripts/exercise-plugin.ts').studyPapers>;
  export const afterCorrect: import('../../scripts/exercise-plugin.ts').AfterCorrectCode[];
}
declare module 'virtual:self-report' {
  export const report: ReturnType<typeof import('../../scripts/exercise-plugin.ts').selfReport>;
}
declare module 'virtual:cases' {
  export const cases: import('../../scripts/exercise-plugin.ts').CaseEntry[];
}
