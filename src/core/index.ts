/**
 * Known Answer: compare code with numbers somebody else published, and measure whether those comparisons would notice a
 * mistake. Pure functions only: no page, network, clock, files or chance unless passed in. Planting mistakes in source
 * text needs a parser and lives in `known-answer/plant`.
 */

export * from './check.ts';
export * from './lint.ts';
export * from './list.ts';
export * from './measure.ts';
export * from './mistakes.ts';
export * from './next.ts';
export * from './numbers.ts';
export * from './random.ts';
export * from './say.ts';
export * from './switch.ts';
export { version } from './version.ts';
export * from './width.ts';
