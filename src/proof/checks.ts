/**
 * This project's own known answers: every expected value was printed by somebody else. The test suite, `npm run proof`
 * and the Proof page run this same list.
 */

import { kidneyEgfr, type Printed, seaDepth, windChill } from '../../data/printed.ts';
import strdSets from '../../data/strd.json' with { type: 'json' };
import { minnesotaPeakFlow } from '../../study/mistake-first/obscure/minnesota-peak-flow.ts';
import { newMexicoMeanFlow } from '../../study/mistake-first/obscure/new-mexico-mean-flow.ts';
import { wisconsinPeakFlow } from '../../study/mistake-first/obscure/wisconsin-peak-flow.ts';
import { agrees } from '../core/check.ts';
import { instrument } from '../core/instrument.ts';
import { type Kind, planMistakes, RADIANS_PER_DEGREE, UNIT_SLIPS } from '../core/mistakes.ts';
import {
  mean,
  meanInterval,
  normalQuantile,
  type PairedCounts,
  pairedDifference,
  signFlip,
  standardDeviation,
  tQuantile,
  wilson,
} from '../core/numbers.ts';
import { Mt19937 } from '../core/random.ts';
import { roundingHalfWidth } from '../core/width.ts';
import { egfr } from '../formulas/kidney-egfr.ts';
import { seaDepth as depthOf } from '../formulas/sea-depth.ts';
import { windChill as windChillOf } from '../formulas/wind-chill.ts';
import type { Check, Group, Source } from './harness.ts';
import * as from from './sources.ts';

/** A number typed as printed, with half a unit of its last digit as the tolerance. */
function rounded(printed: string): Pick<Check, 'printed' | 'expected' | 'tolerance' | 'toleranceReason'> {
  const decimals = printed.split('.')[1]?.length ?? 0;
  return {
    printed,
    expected: Number(printed),
    tolerance: Number(`5e${-decimals - 1}`),
    toleranceReason: decimals
      ? `half a unit in the last digit: the source prints ${decimals} decimal${decimals > 1 ? 's' : ''}`
      : 'the source prints whole numbers',
  };
}
const exact = (printed: string): Pick<Check, 'printed' | 'expected'> => ({
  printed,
  expected: Number(printed),
});

// Shares and their uncertainty

const share = (
  id: string,
  claim: string,
  source: Source,
  printed: string,
  [successes, trials, percent]: [number, number, number],
  end: 0 | 1,
  sides: 1 | 2 = 2,
): Check => ({
  id,
  claim,
  source,
  ...rounded(printed),
  inputs: { successes, trials, percent },
  run: () => wilson(successes, trials, percent / 100, sides)[end],
});
const wilsonTable = from.dataplot('Sample output, Wilson method, 8 successes in 30');

const shares: Group = {
  id: 'shares',
  title: 'Shares and their uncertainty',
  about:
    'Every "34 of 84" on this site carries a Wilson interval: how far the true share could be from the one counted. These are the limits that three other groups printed.',
  checks: [
    share(
      'wilson-50-low',
      'For 8 of 30, the lower 50% limit is 0.215992',
      wilsonTable,
      '0.215992',
      [8, 30, 50],
      0,
    ),
    share(
      'wilson-50-high',
      'For 8 of 30, the upper 50% limit is 0.324313',
      wilsonTable,
      '0.324313',
      [8, 30, 50],
      1,
    ),
    share(
      'wilson-95-low',
      'For 8 of 30, the lower 95% limit is 0.141827',
      wilsonTable,
      '0.141827',
      [8, 30, 95],
      0,
    ),
    share(
      'wilson-95-high',
      'For 8 of 30, the upper 95% limit is 0.444480',
      wilsonTable,
      '0.444480',
      [8, 30, 95],
      1,
    ),
    share(
      'wilson-99999-low',
      'For 8 of 30, the lower 99.999% limit, far out in the tail, is 0.066181',
      wilsonTable,
      '0.066181',
      [8, 30, 99.999],
      0,
    ),
    share(
      'wilson-99999-high',
      'For 8 of 30, the upper 99.999% limit is 0.651056',
      wilsonTable,
      '0.651056',
      [8, 30, 99.999],
      1,
    ),
    share(
      'wilson-one-sided',
      'With 26 defects in 200, the share is at least 0.09577, with 95% confidence on one side only',
      from.handbookShares('One-sided confidence intervals, the worked example'),
      '0.09577',
      [26, 200, 95],
      0,
      1,
    ),
    share(
      'wilson-camis-low',
      'For 36 of 154, R gives a lower 95% limit of 0.174',
      from.camis('Output of cardx::proportion_ci_wilson, conf.low'),
      '0.174',
      [36, 154, 95],
      0,
    ),
    share(
      'wilson-camis-high',
      'For 36 of 154, R gives an upper 95% limit of 0.307',
      from.camis('Output of cardx::proportion_ci_wilson, conf.high'),
      '0.307',
      [36, 154, 95],
      1,
    ),
  ],
};

// Tails

const tail = (id: string, p: number, printed: string, df?: number): Check => ({
  id,
  claim: df
    ? `With ${df} degree${df > 1 ? 's' : ''} of freedom, ${p * 100}% of Student's t lies below ${printed}`
    : `${p * 100}% of the normal curve lies below ${printed}`,
  source: from.handbookT(`Table, ${df ? `row ${df}` : 'last row'}, column ${p.toFixed(3)}`),
  ...rounded(printed),
  inputs: df ? { p, degreesOfFreedom: df } : { p },
  run: () => (df ? tQuantile(p, df) : normalQuantile(p)),
});

const tails: Group = {
  id: 'tails',
  title: 'Points of the normal and t curves',
  about:
    'Intervals are only as good as the point of the curve they start from. A poor method fails far out, at 99.9%.',
  checks: [
    tail('normal-975', 0.975, '1.960'),
    tail('normal-999', 0.999, '3.090'),
    tail('t1-975', 0.975, '12.706', 1),
    tail('t8-975', 0.975, '2.306', 8),
    tail('t30-975', 0.975, '2.042', 30),
    tail('t1-999', 0.999, '318.309', 1),
    tail('t8-999', 0.999, '4.501', 8),
  ],
};

// Two lists compared on the same mistakes

type Row = readonly [e: number, f: number, g: number, h: number, low: number, high: number];
/** Table III, method 10. The last six rows are symmetric about zero, so the paper prints one limit for both ends. */
const NEWCOMBE: readonly Row[] = [
  [36, 12, 2, 0, 0.0569, 0.3404],
  [20, 12, 2, 16, 0.0562, 0.3292],
  [18, 12, 2, 18, 0.0562, 0.329],
  [36, 14, 0, 0, 0.1528, 0.4167],
  [35, 14, 0, 1, 0.1461, 0.4175],
  [18, 14, 0, 18, 0.1441, 0.3963],
  [2, 97, 1, 0, 0.8721, 0.9854],
  [1, 97, 1, 1, 0.8736, 0.985],
  [0, 29, 1, 0, 0.6666, 0.9882],
  [2, 98, 0, 0, 0.9178, 0.9945],
  [1, 98, 0, 1, 0.9171, 0.9916],
  [0, 30, 0, 0, 0.8395, 1],
  [54, 0, 0, 0, -0.0664, 0.0664],
  [53, 0, 0, 1, -0.0729, 0.0729],
  [30, 0, 0, 24, -0.0358, 0.0358],
  [29, 0, 0, 25, -0.0354, 0.0354],
  [28, 0, 0, 26, -0.0352, 0.0352],
  [27, 0, 0, 27, -0.0351, 0.0351],
];
const counts = ([both, onlyFirst, onlySecond, neither]: readonly number[]) =>
  ({ both, onlyFirst, onlySecond, neither }) as PairedCounts;
const pair = (
  cells: [number, number, number, number],
  end: 'low' | 'high',
  printed: string,
  note: string,
): Check => ({
  id: `paired-${cells.join('-')}-${end}`,
  claim: `When two lists are compared on ${cells.reduce((a, b) => a + b, 0)} mistakes and ${note}, the ${end === 'low' ? 'lower' : 'upper'} limit of the difference is ${printed}`,
  source: from.newcombe('Table III, method 10, pp. 2641-2642'),
  ...rounded(printed),
  inputs: { ...counts(cells) },
  run: () => pairedDifference(counts(cells)).interval[end === 'low' ? 0 : 1],
});

const paired: Group = {
  id: 'paired',
  title: 'Two lists compared on the same mistakes',
  about:
    "The study asks whether an AI's own tests notice more or fewer mistakes than published values do. Both lists face the same mistakes, so an ordinary comparison of two shares would be wrong.",
  checks: [
    pair([36, 12, 2, 0], 'low', '0.0569', 'they disagree on 14'),
    pair([36, 12, 2, 0], 'high', '0.3404', 'they disagree on 14'),
    {
      ...pair([1, 97, 1, 1], 'low', '0.8736', 'one list alone notices 97'),
      codeGives: 0.87367,
      knownDifference:
        "We get 0.87367. The paper defines method 10 to be the same as its method 8 whenever e times h is below f times g, as it is here, and in this same row it prints 0.8737 for method 8, which is our answer. So the printed 0.8736 is one unit in the last digit away from the paper's own definition.",
    },
    pair([1, 97, 1, 1], 'high', '0.9850', 'one list alone notices 97'),
    pair([0, 30, 0, 0], 'low', '0.8395', 'they disagree on every one'),
    pair([54, 0, 0, 0], 'high', '0.0664', 'both notice every one'),
    pair([28, 0, 0, 26], 'high', '0.0352', 'they agree on every one, half of them unnoticed'),
    {
      id: 'paired-table',
      claim:
        'Of the 36 limits in the paper, the 35 besides the one above come out the same, to the four decimals it prints',
      source: from.newcombe('Table III, method 10, all 18 rows, pp. 2641-2642'),
      ...exact('35'),
      run: () =>
        NEWCOMBE.flatMap((row) => {
          const { interval } = pairedDifference(counts(row));
          return interval.filter((limit, i) =>
            agrees({ expected: row[4 + i] as number, tolerance: 5e-5 }, limit),
          );
        }).length,
    },
  ],
};

// Chance alone

/** Differences in height between crossed and self-fertilised maize, in eighths of an inch (Darwin's data). */
const MAIZE = [49, -67, 8, 16, 6, 23, 28, 41, 14, 29, 56, 24, 75, 60, -48];
/** Table 4: patterns with a sum larger than, equal to and smaller than 314, by the number of negative differences. */
const FISHER_TABLE = [
  [1, 0, 0],
  [15, 0, 0],
  [94, 1, 10],
  [263, 3, 189],
  [302, 11, 1052],
  [138, 12, 2853],
  [22, 1, 4982],
  [0, 0, 22819], // seven or more negative
];

/** Rebuilds Fisher's table with `signFlip`, by finding how many patterns of each size exceed the observed sum. */
function fisherTable(): number[][] {
  const sizes = MAIZE.map(Math.abs);
  const total = sizes.reduce((a, b) => a + b, 0);
  const table = FISHER_TABLE.map(() => [0, 0, 0]);
  for (let pattern = 0; pattern < 2 ** sizes.length; pattern++) {
    let sum = total;
    let negatives = 0;
    sizes.forEach((size, i) => {
      if ((pattern >> i) & 1) {
        sum -= 2 * size;
        negatives++;
      }
    });
    const row = table[Math.min(negatives, 7)] as number[];
    const column = sum > 314 ? 0 : sum === 314 ? 1 : 2;
    row[column] = (row[column] as number) + 1;
  }
  return table;
}

const chance: Group = {
  id: 'chance',
  title: 'Could chance alone do this?',
  about:
    "Fisher counted by hand how often random signs would give Darwin's maize a difference as large as the one seen. The study uses the same test on nine projects.",
  checks: [
    {
      id: 'fisher-exceed',
      claim: 'Of the 32,768 ways to give 15 differences a sign, 835 have a sum above 314',
      source: from.fisher('Section 21, Table 4, p. 52'),
      ...exact('835'),
      run: () => signFlip(MAIZE).larger,
    },
    {
      id: 'fisher-at-least',
      claim: 'and 863 have a sum of 314 or more',
      source: from.fisher('Section 21, p. 52'),
      ...exact('863'),
      run: () => {
        const { larger, equal } = signFlip(MAIZE);
        return larger + equal;
      },
    },
    {
      id: 'fisher-share',
      claim: 'In either direction, chance alone does as well in 5.267% of the ways',
      source: from.fisher('Section 21, p. 52'),
      ...rounded('5.267'),
      unit: '%',
      run: () => 100 * signFlip(MAIZE).twoSided,
    },
    {
      id: 'fisher-t',
      claim: "Student's t for the same 15 differences is 2.148",
      source: from.fisher('Section 21, Table 5, p. 54'),
      ...rounded('2.148'),
      run: () => meanInterval(MAIZE).t,
    },
    {
      id: 'fisher-table',
      claim:
        "All 24 counts in Fisher's table come out the same, and their totals are what the test function reports",
      source: from.fisher('Section 21, Table 4, p. 52'),
      ...exact('24'),
      run: () => {
        const table = fisherTable();
        const total = (column: number) => table.reduce((a, row) => a + (row[column] as number), 0);
        const { larger, equal } = signFlip(MAIZE);
        if (total(0) !== larger || total(1) !== equal) return 0;
        return table.flatMap((row, i) => row.filter((n, j) => n === FISHER_TABLE[i]?.[j])).length;
      },
    },
  ],
};

// Averages and spread

/** Distance from |x| to the next number a computer can hold. */
function gap(x: number): number {
  return 2 ** (Math.floor(Math.log2(Math.abs(x))) - 52);
}

const averages: Group = {
  id: 'averages',
  title: 'Averages and spread, on data chosen to be hard',
  about:
    'The US National Institute of Standards and Technology publishes data sets with certified answers, some built so that a careless formula loses every digit.',
  checks: strdSets.flatMap((set) => {
    const largest = set.values.reduce((a, v) => Math.max(a, Math.abs(v)), 0);
    const one = (what: 'mean' | 'sd', name: string, run: () => number): Check => {
      const printed = set[what];
      const digit = roundingHalfWidth(printed).half;
      const storage = gap(largest) / 2;
      return {
        id: `strd-${set.name}-${what}`,
        claim: `The ${name} of the ${set.n.toLocaleString('en')} values in ${set.name} is ${Number(printed)}`,
        source: from.strd(set.name),
        printed,
        expected: Number(printed),
        tolerance: Math.max(digit, storage),
        toleranceReason:
          storage > digit
            ? 'half the gap between neighbouring computer numbers at the size of these data: the data themselves cannot be stored more closely'
            : 'half a unit in the last certified digit',
        inputs: { dataset: set.name },
        run,
      };
    };
    const spread = one('sd', 'standard deviation', () => standardDeviation(set.values));
    const middle = one('mean', 'mean', () => mean(set.values));
    return ['Lottery', 'Lew', 'NumAcc3', 'NumAcc4'].includes(set.name) ? [spread, middle] : [spread];
  }),
};

// The random draw

const REFERENCE_KEY = [0x123, 0x234, 0x345, 0x456];
const nth = (random: Mt19937, n: number) => {
  for (let i = 1; i < n; i++) random.next32();
  return random.next32();
};

const draws: Group = {
  id: 'draws',
  title: 'The random draw can be repeated',
  about:
    'When only some mistakes are planted, they are drawn by a published generator from a printed seed, so that a stranger can draw the same ones.',
  checks: [
    {
      id: 'mt-1',
      claim: 'The first number of the reference run is 1067595299',
      source: from.twisterOutput('1000 outputs of genrand_int32(), first'),
      ...exact('1067595299'),
      inputs: { position: 1 },
      run: () => nth(new Mt19937(REFERENCE_KEY), 1),
    },
    {
      id: 'mt-5',
      claim: 'The fifth number of the reference run is 4228976476',
      source: from.twisterOutput('1000 outputs of genrand_int32(), fifth'),
      ...exact('4228976476'),
      inputs: { position: 5 },
      run: () => nth(new Mt19937(REFERENCE_KEY), 5),
    },
    {
      id: 'mt-10000',
      claim: 'The 10,000th number of the C++ standard generator is 4123659995',
      source: from.cppStandard('paragraph 3, required behavior of mt19937'),
      ...exact('4123659995'),
      inputs: { position: 10000 },
      run: () => nth(Mt19937.plain(5489), 10000),
    },
  ],
};

// Reading a source's own rounding

const width = (
  id: string,
  what: string,
  text: string,
  power: number,
  printed: string,
  source: Source,
): Check => ({
  id: `width-${id}`,
  claim: `${what}, written ${text}, may be off by ${printed}${power ? ` in units of 1e${power}` : ''}`,
  source,
  ...exact(printed),
  inputs: { text },
  run: () => roundingHalfWidth(text).half / Number(`1e${power}`),
});

const widths: Group = {
  id: 'widths',
  title: "Reading a source's own uncertainty",
  about:
    'The linter compares each tolerance with what the source itself claims. For physical constants that is the number in brackets, which counts in units of the last digits.',
  checks: [
    width(
      'rule',
      'The example that explains the notation',
      '1 234.567 89(11)',
      0,
      '0.00011',
      from.concise('Concise notation, the example'),
    ),
    width(
      'G',
      'The constant of gravitation',
      '6.674 30(15)e-11',
      -11,
      '0.00015',
      from.constant('bg', 'gravitation'),
    ),
    width(
      'electron',
      'The mass of the electron in kilograms',
      '9.109 383 7139(28)e-31',
      -31,
      '0.0000000028',
      from.constant('me', 'electron mass'),
    ),
    width(
      'alpha',
      'The fine-structure constant',
      '7.297 352 5643(11)e-3',
      -3,
      '0.0000000011',
      from.constant('alph', 'fine-structure constant'),
    ),
    width(
      'proton',
      'The mass of the proton in kilograms',
      '1.672 621 925 95(52)e-27',
      -27,
      '0.00000000052',
      from.constant('mp', 'proton mass'),
    ),
    width(
      'rydberg',
      'The Rydberg constant per metre',
      '10 973 731.568 157(12)',
      0,
      '0.000012',
      from.constant('ryd', 'Rydberg constant'),
    ),
  ],
};

// The kinds of mistake

const becomes = (id: string, kind: Kind, before: string, after: string, where: string): Check => ({
  id: `kind-${id}`,
  claim: `Among the mistakes planted in "${before}" is "${after}"`,
  source: from.stryker(where),
  printed: after,
  expected: after,
  inputs: { code: before },
  run: () => {
    const mistake = planMistakes(instrument(before, 'line.js').sites).find((m) => m.kind === kind);
    return mistake ? before.replace(mistake.was, mistake.now) : 'nothing planted';
  },
});

const kinds: Group = {
  id: 'kinds',
  title: "The kinds of mistake, beside another tool's",
  about:
    'StrykerJS is a widely used tool that plants mistakes in ordinary software. Where both tools change the same sign, they should change it the same way.',
  checks: [
    becomes('plus', 'arithmetic', 'a + b', 'a - b', 'Arithmetic Operator'),
    becomes('times', 'arithmetic', 'a * b', 'a / b', 'Arithmetic Operator'),
    becomes('remainder', 'arithmetic', 'a % b', 'a * b', 'Arithmetic Operator'),
    becomes('less', 'boundary', 'a < b', 'a <= b', 'Equality Operator'),
    becomes('more', 'boundary', 'a > b', 'a >= b', 'Equality Operator'),
    becomes('and', 'and-or', 'a && b', 'a || b', 'Logical Operator'),
    becomes('min', 'min-max', 'Math.min(a, b)', 'Math.max(a, b)', 'Method Expression'),
  ],
};

// The unit slips

/** The factor in our table that lies closest to a published one. A mistyped table entry shows up as a difference. */
const nearestFactor = (wanted: number) =>
  [...UNIT_SLIPS.keys()].reduce((best, f) => (Math.abs(f - wanted) < Math.abs(best - wanted) ? f : best));
const seconds = (id: string, name: string, printed: string): Check => ({
  id: `unit-${id}`,
  claim: `One ${name} is ${printed} seconds`,
  source: from.siGuide(`Appendix B.8, entry "${name}"`),
  ...exact(printed),
  unit: 's',
  inputs: { unit: name },
  run: () => nearestFactor(Number(printed)),
});

const units: Group = {
  id: 'units',
  title: 'The unit slips are real conversion factors',
  about:
    'A planted unit mistake replaces a true factor by one that people confuse it with. The true ones are compared with the NIST guide.',
  checks: [
    {
      id: 'unit-kmh',
      claim: 'One kilometre per hour is 0.2777778 metres per second',
      source: from.siGuide('Appendix B.8, entry "kilometer per hour"'),
      ...rounded('0.2777778'),
      unit: 'm/s',
      inputs: { unit: 'km/h' },
      run: () => UNIT_SLIPS.get(3.6)?.[1] ?? 0,
    },
    {
      id: 'unit-degree',
      claim: 'One degree is 0.01745329 radians',
      source: from.siGuide('Appendix B.8, entry "degree (angle)"'),
      ...rounded('0.01745329'),
      unit: 'rad',
      inputs: { unit: 'degree' },
      run: () => RADIANS_PER_DEGREE,
    },
    seconds('minute', 'minute', '60'),
    seconds('hour', 'hour', '3600'),
    seconds('day', 'day', '86400'),
  ],
};

// The three formulas of the exercises

const countAgreeing = (cells: readonly Printed[], answer: (...inputs: never[]) => number) =>
  cells.filter((cell) => {
    const actual = answer(...(Object.values(cell.inputs) as never[]));
    return cell.expected === 'refuses' ? Number.isNaN(actual) : agrees(cell as { expected: number }, actual);
  }).length;

const chill = (id: string, source: Source, tempF: number, windMph: number, printed: string): Check => ({
  id: `wind-${id}`,
  claim: `At ${tempF} °F and a ${windMph} mph wind the wind chill is ${printed} °F`,
  source,
  ...rounded(printed),
  toleranceReason: 'the chart prints whole degrees',
  unit: '°F',
  inputs: { tempF, windMph },
  run: () => windChillOf(tempF, windMph),
});

const wind: Group = {
  id: 'wind',
  title: 'Exercise 1: wind chill',
  about:
    'The formula on the first page, unbroken, against the chart that the US National Weather Service prints.',
  checks: [
    chill('0-15', from.windText('text beside the chart'), 0, 15, '-19'),
    chill('40-5', from.windChart('row 5 mph, column 40 °F'), 40, 5, '36'),
    chill('45-60', from.windChart('row 60 mph, column -45 °F'), -45, 60, '-98'),
    {
      id: 'wind-chart',
      claim: 'All 216 answers in the printed chart agree, to the whole degree it prints',
      source: from.windChart('the whole chart, 12 rows of 18'),
      ...exact('216'),
      run: () => countAgreeing(windChill, windChillOf),
    },
  ],
};

const depth = (id: string, where: string, decibars: number, latitudeDeg: number, printed: string): Check => ({
  id: `depth-${id}`,
  claim: `At ${decibars.toLocaleString('en')} decibars and latitude ${latitudeDeg}°, the depth is ${printed} metres`,
  source: from.unesco(where),
  ...rounded(printed),
  unit: 'm',
  inputs: { decibars, latitudeDeg },
  run: () => depthOf(decibars, latitudeDeg),
});

const sea: Group = {
  id: 'sea',
  title: 'Exercise 2: depth of the sea',
  about:
    'Pressure turned into depth, against the table and the check value that the authors of the method printed.',
  checks: [
    depth('check', 'p. 28, CHECKVALUE', 10000, 30, '9712.653'),
    depth('5000-0', 'p. 28, table, row 5000, latitude 0', 5000, 0, '4915.04'),
    depth('10000-90', 'p. 28, table, row 10000, latitude 90', 10000, 90, '9674.23'),
    {
      id: 'depth-table',
      claim: 'All 55 depths in the table and the check value agree, to the last digit printed',
      source: from.unesco('p. 28, the whole table and CHECKVALUE'),
      ...exact('56'),
      run: () => countAgreeing(seaDepth, depthOf),
    },
  ],
};

const filtration = (age: number, female: boolean, creatinine: number, printed: string): Check => ({
  id: `egfr-${age}${female ? 'f' : 'm'}-${creatinine.toFixed(2).replace('.', '')}`,
  claim: `For a ${female ? 'woman' : 'man'} of ${age} with a creatinine of ${creatinine.toFixed(2)} mg/dL, the filtration rate is ${printed}`,
  source: from.kidneyTicket(
    `p. 2, test table, ${female ? 'female' : 'male'} ${age}, ${creatinine.toFixed(2)} mg/dL`,
  ),
  ...rounded(printed),
  unit: 'mL/min/1.73 m²',
  inputs: { creatinine, age, female },
  run: () => egfr(creatinine, age, female),
});

const kidney: Group = {
  id: 'kidney',
  title: 'Exercise 3: kidney filtration rate',
  about:
    "The eight test patients that the US National Kidney Foundation gives to laboratories, and the age below which the equation must not answer. Not for anybody's care.",
  checks: [
    ...kidneyEgfr
      .filter((k) => k.expected !== 'refuses')
      .map((k) =>
        filtration(
          k.inputs.age as number,
          k.inputs.female as boolean,
          k.inputs.creatinine as number,
          k.printed,
        ),
      ),
    {
      id: 'egfr-under-18',
      claim: 'Below the age of 18 the equation gives no answer, for either sex',
      source: from.kidneyTicket('p. 2, test table, first two rows: "do not calculate"'),
      printed: 'do not calculate',
      expected: true,
      run: () => Number.isNaN(egfr(0.9, 17, false)) && Number.isNaN(egfr(0.7, 17, true)),
    },
  ],
};

// Rivers

const river = (
  id: string,
  claim: string,
  source: Source,
  printed: string,
  inputs: Record<string, number>,
  answer: () => number,
): Check => ({ id: `river-${id}`, claim, source, ...rounded(printed), inputs, run: answer });

const rivers: Group = {
  id: 'rivers',
  title: 'Exercise 4: three formulas few people know',
  about:
    'Equations from recent US Geological Survey reports, each with a worked example in the report. One example does not quite follow from its own equation.',
  checks: [
    river(
      'minnesota',
      'For a small stream in Minnesota, the logarithm of the 1% flood is 3.025',
      from.minnesota('p. 9, Example 1'),
      '3.025',
      { areaSqMi: 2.216, pmpeMm: 133.265 },
      () => Math.log10(minnesotaPeakFlow(2.216, 133.265)),
    ),
    river(
      'wisconsin-2',
      'For a stream in Wisconsin, the logarithm of the 1% flood is 2.77',
      from.wisconsin('p. 21, Example 2'),
      '2.77',
      { areaSqMi: 35.1, openWaterPct: 2.49, wetlandPct: 20.97 },
      () => Math.log10(wisconsinPeakFlow(35.1, 2.49, 20.97)),
    ),
    {
      ...river(
        'wisconsin-3',
        'For another stream in Wisconsin, the logarithm of the 1% flood is 3.23',
        from.wisconsin('p. 22, Example 3'),
        '3.23',
        { areaSqMi: 23.7, openWaterPct: 0, wetlandPct: 6.44 },
        () => Math.log10(wisconsinPeakFlow(23.7, 0, 6.44)),
      ),
      codeGives: 3.2386,
      knownDifference:
        "The report's own equation gives 3.2386, which rounds to 3.24. The report prints 3.23, as if the last digits were cut off and not rounded. Its 1,698 cubic feet per second is 10 to the power 3.23; the equation gives about 1,732.",
    },
    {
      ...river(
        'new-mexico',
        'For a basin in New Mexico, the adjusted harmonic mean flow is 4.02 cubic feet per second',
        from.newMexico('p. 26, Example 2'),
        '4.02',
        { areaSqMi: 250, elevationFt: 6800, precipIn: 22.5 },
        () => newMexicoMeanFlow(250, 6800, 22.5),
      ),
      unit: 'ft³/s',
    },
  ],
};

export const groups: Group[] = [
  shares,
  tails,
  paired,
  chance,
  averages,
  draws,
  widths,
  kinds,
  units,
  wind,
  sea,
  kidney,
  rivers,
];
