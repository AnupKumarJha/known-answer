/** The script inside the page that `known-answer page` writes: runs the checks again in the reader's browser. */
import { type Check, type Group, runCheck } from '../core/check.ts';
import { answerFor, type DeclaredCheck, type JsCall, pick } from '../core/list.ts';
import { shown } from '../core/say.ts';

/** A check and the row of the table it belongs to. */
type Placed = [row: number, check: Check];

/** The checks of a TypeScript list, in the order of the table. */
export const fromGroups = (groups: Group[]): Placed[] =>
  groups.flatMap((g) => g.checks).map((check, row) => [row, check]);

/** The checks of a JSON list that call JavaScript. */
export const fromList = (
  declared: [row: number, check: Omit<DeclaredCheck, 'run'> & { run: JsCall }][],
  functions: Record<string, (...args: unknown[]) => unknown>,
): Placed[] =>
  declared.map(([row, { run, ...check }]) => [
    row,
    {
      ...check,
      run: () =>
        answerFor(check.expected, async () =>
          pick(await functions[run.js]?.(...structuredClone(run.args ?? [])), run.pick),
        ),
    },
  ]);

export function start(checks: Placed[]): void {
  const status = document.getElementById('status') as HTMLElement;
  const button = document.getElementById('again') as HTMLButtonElement;
  const recorded = status.textContent ?? '';
  const again = async () => {
    button.disabled = true;
    const counts = { match: 0, differs: 0, fail: 0, error: 0 };
    for (const [row, check] of checks) {
      const result = await runCheck(check);
      counts[result.verdict]++;
      const cells = document.getElementById(`row-${row}`)?.children;
      if (!cells) continue;
      (cells[2] as HTMLElement).textContent =
        result.verdict === 'error'
          ? (result.error ?? 'error')
          : shown(result.actual, check.conversion ? undefined : check.printed, check.expected);
      (cells[3] as HTMLElement).textContent = result.verdict;
      (cells[3] as HTMLElement).className = result.verdict;
    }
    const bad = counts.fail + counts.error;
    status.textContent = `Run again in this browser at ${new Date().toLocaleTimeString()}: ${counts.match} of ${checks.length} ${counts.match === 1 || checks.length === 1 ? 'matches' : 'match'}${counts.differs ? `, ${counts.differs} for a stated reason do not` : ''}${bad ? `, ${bad} do not agree` : ''}. ${recorded}`;
    button.disabled = false;
  };
  button.hidden = false;
  button.addEventListener('click', () => void again());
  void again();
}
