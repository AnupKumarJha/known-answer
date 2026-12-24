/** One list that sets each rule off and one like it that does not. The numbers are real where a source is named. */
import type { Check, Group } from './check.ts';
import type { History, Repository, RuleId } from './lint.ts';

export interface Example {
  note: string;
  groups: Group[];
  repository?: Repository;
  history?: History;
}

const chart = {
  title: 'NWS Wind Chill Chart',
  where: 'row 15 mph, column 0 °F',
  url: 'https://www.weather.gov/media/safety/windchillchart3.pdf',
};
const mine: Repository = { urls: ['git+https://github.com/someone/windmill.git'] };

let next = 0;
/** A check with nothing wrong with it, except what is asked for. */
const check = (expected: Check['expected'], changes: Partial<Check> = {}): Check => {
  const id = `example-${++next}`;
  return {
    id,
    claim: `Claim ${next}`,
    source: chart,
    expected,
    ...(typeof expected === 'number'
      ? { tolerance: 0.5, toleranceReason: 'the chart prints whole degrees' }
      : {}),
    run: () => expected,
    ...changes,
  };
};
const list = (note: string, checks: Check[], facts: Partial<Example> = {}): Example => ({
  note,
  groups: [{ id: 'example', title: 'Example', about: '', checks }],
  ...facts,
});
const from = (url: string) => ({ source: { ...chart, url } });

const depth = (decibars: number, latitudeDeg: number, printed: string) =>
  check(Number(printed), { printed, tolerance: 0.005, inputs: { decibars, latitudeDeg } });
const history = (valueFirstSeen: string): ((checks: Check[]) => Partial<Example>) => {
  return (checks) => ({
    history: {
      usable: true,
      valueFirstSeen: Object.fromEntries(checks.map((c) => [c.id, valueFirstSeen])),
      codeAdded: { 'wind.js': '3fa21c9' },
    },
  });
};
const three = [check(-19), check(36), check(-98)];

export const EXAMPLES: Record<RuleId, { fires: Example; quiet: Example }> = {
  'no-outside-source': {
    fires: list('a value with an empty address', [check(-19, from(''))]),
    quiet: list('a value with an address and a place in the chart', [check(-19)]),
  },
  'own-repository': {
    fires: list(
      "a file in the project's own repository",
      [check(-19, from('https://raw.githubusercontent.com/someone/windmill/main/data.csv'))],
      { repository: mine },
    ),
    quiet: list(
      'the same host, somebody else’s repository',
      [check(-19, from('https://raw.githubusercontent.com/someone/windmill-data/main/data.csv'))],
      { repository: mine },
    ),
  },
  'ai-is-not-a-source': {
    fires: list('a shared chat', [check(-19, from('https://chatgpt.com/share/0000'))]),
    quiet: list('a journal page', [check(-19, from('https://doi.org/10.1175/BAMS-86-10-1453'))]),
  },
  'duplicate-id': {
    fires: list('one id used twice', [check(-19, { id: 'a' }), check(36, { id: 'a' })]),
    quiet: list('two ids', [check(-19), check(36)]),
  },
  'not-a-number': {
    fires: list('an expected value of NaN', [check(Number.NaN)]),
    quiet: list('code that should decline, said in words', [check('refuses')]),
  },
  'not-the-printed-value': {
    fires: list('0.0957 typed as 0.0975', [
      check(0.0975, {
        printed: '0.0957',
        tolerance: 0.00005,
        toleranceReason: 'the source prints 4 decimals',
      }),
    ]),
    quiet: list('0.0957 typed as 0.0957', [
      check(0.0957, {
        printed: '0.0957',
        tolerance: 0.00005,
        toleranceReason: 'the source prints 4 decimals',
      }),
    ]),
  },
  'cannot-fail': {
    fires: list('a reason, and any answer passes', [
      check(3.23, { printed: '3.23', tolerance: 0.005, knownDifference: 'the source cut its digits off' }),
    ]),
    quiet: list('a reason, and the answer it explains', [
      check(3.23, {
        printed: '3.23',
        tolerance: 0.005,
        knownDifference: 'the source cut its digits off',
        codeGives: 3.2386,
      }),
    ]),
  },
  'tolerance-without-reason': {
    fires: list('half a degree, no reason', [check(-19, { toleranceReason: undefined })]),
    quiet: list('half a degree, because the chart prints whole degrees', [check(-19)]),
  },
  'wider-than-the-source': {
    fires: list('9712.653 accepted to within a centimetre', [
      check(9712.653, { printed: '9712.653', tolerance: 0.01 }),
    ]),
    quiet: list('9712.653 accepted to within half a millimetre', [
      check(9712.653, { printed: '9712.653', tolerance: 0.0005 }),
    ]),
  },
  'too-small-to-tell': {
    fires: list('the mass of an electron in kilograms', [
      check(9.109e-31, { printed: '9.109e-31', tolerance: 5e-35 }),
    ]),
    quiet: list('the same mass in units of 1e-31 kg', [
      check(9.109, { printed: '9.109', tolerance: 0.0005 }),
    ]),
  },
  'stopped-clock': {
    fires: list(
      'five checks of the same constant',
      [9.8, 9.8, 9.7, 9.9, 9.8].map((g) => check(g)),
    ),
    quiet: list('three far corners of the chart', three),
  },
  echo: {
    fires: list('a temperature correction checked only where it is nearly zero', [
      check(0.1, { inputs: { measured: 0 }, tolerance: 0.2 }),
      check(10.1, { inputs: { measured: 10 }, tolerance: 0.2 }),
      check(41.9, { inputs: { measured: 40 }, tolerance: 0.2 }),
    ]),
    quiet: list('the same correction checked where it matters', [
      check(41.9, { inputs: { measured: 40 }, tolerance: 0.2 }),
      check(64.2, { inputs: { measured: 60 }, tolerance: 0.2 }),
    ]),
  },
  'one-operating-point': {
    fires: list('a depth table read only at latitude 30°', [
      depth(500, 30, '496.00'),
      depth(5000, 30, '4908.56'),
      depth(10000, 30, '9712.65'),
    ]),
    quiet: list('the table read down and across', [
      depth(500, 0, '496.65'),
      depth(5000, 30, '4908.56'),
      depth(10000, 90, '9674.23'),
    ]),
  },
  copy: {
    fires: list('one cell of the chart entered twice', [
      check(-19, { inputs: { tempF: 0, windMph: 15 } }),
      check(-19, { inputs: { windMph: 15, tempF: 0 } }),
    ]),
    quiet: list('two cells with the same answer', [
      check(-19, { inputs: { tempF: 0, windMph: 15 } }),
      check(-19, { inputs: { tempF: 5, windMph: 30 } }),
    ]),
  },
  'same-commit': {
    fires: list('values and code in one commit', three, history('3fa21c9')(three)),
    quiet: list('values added in a later commit', three, history('77ab012')(three)),
  },
};
