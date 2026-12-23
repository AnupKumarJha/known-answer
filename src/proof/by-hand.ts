/**
 * What has no outside source, and says so: the complete list of single mistakes for one small program, written out by
 * hand before the engine saw it. It shows that the engine finds every place it should and no others.
 */

export const PROGRAM = `export function drift(speeds: number[], from: number, to: number): number {
  let metres = 0;
  for (let i = from; i < to; i++) metres += speeds[i] * 60;
  return metres > 0 ? (metres - 5) * 3.6 : -1;
}
`;

/** Line, what stands there, and everything it can become. */
export const BY_HAND: readonly (readonly [line: number, was: string, now: readonly string[]])[] = [
  [2, '0', ['1']],
  [3, '<', ['<=', '>']],
  [3, '+=', ['-=']],
  [3, 'i', ['i + 1', 'i - 1']],
  [3, '*', ['/']],
  [3, '60', ['6', '0', '660', '600', '61', '59', '1', '3600']],
  [4, '?', ['the two cases swapped']],
  [4, '>', ['>=', '<']],
  [4, '0', ['1']],
  [4, '(metres - 5)', ['metres - 5']],
  [4, '-', ['+']],
  [4, '5', ['55', '6', '4']],
  [4, '*', ['/']],
  [4, '3.6', ['6.3', '0.6', '3', '33.6', '3.66', '1', '0.2777777777777778', '36', '0.36']],
  [4, '-', ['no minus']],
  [4, '1', ['11', '2', '0']],
];
