import makeKidney, { sites as kidneySites, source as kidneySource } from 'virtual:exercise/kidney-egfr';
import makeSea, { sites as seaSites, source as seaSource } from 'virtual:exercise/sea-depth';
import makeWind, { sites as windSites, source as windSource } from 'virtual:exercise/wind-chill';
import { kidneyEgfr, LATITUDES, seaDepth, TEMPERATURES, WINDS, windChill } from '../../data/printed.ts';
import { kidneyTicket, unesco, windChart } from '../proof/sources.ts';
import type { Change } from './bench.ts';
import { ExerciseSection, type ExerciseText } from './exercise.tsx';
import { AllCases, BothRows, InWords } from './mistake-first.tsx';
import { OwnCode } from './own-code.tsx';
import { inRepository, minus, mount, Numbered } from './shell.tsx';

const link = (from: (where: string) => { url: string }, text: string) => <a href={from('').url}>{text}</a>;
const NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const inWords = (n: number) => NUMBERS[n] ?? String(n);

const lead = (change: Change): string => {
  if (change.kind === 'digit-swap') return 'Two digits are swapped in this formula.';
  if (change.kind === 'arithmetic') return 'One sign is wrong in this formula.';
  if (change.kind === 'digit-drop') return 'A digit is missing in this formula.';
  if (change.kind === 'digit-double') return 'A digit is doubled in this formula.';
  return 'There is one mistake in this formula.';
};

const wind: ExerciseText = {
  n: 1,
  slug: 'wind-chill',
  program: { make: makeWind, sites: windSites, source: windSource },
  printed: windChill,
  opening: '5:18/0.6125',
  title: (change) =>
    change
      ? `${lead(change)} It still runs. Does anything notice?`
      : 'This formula is right. Change one number and see what notices.',
  about: 'Wind chill, US National Weather Service, 2001. Tap a marked number or sign.',
  listing: {
    breaks: [
      { before: 'windMph <= 3', on: 'phone' },
      { before: 'return NaN', on: 'phone' },
      { before: '- 35.75', on: 'always' },
      { before: '+ 0.4275', on: 'phone' },
    ],
  },
  table: {
    caption: 'The printed chart. An answer turns the right way up when the code agrees with it.',
    across: {
      title: 'Across: wind in miles per hour. Down: air temperature in °F.',
      labels: WINDS.map(String),
    },
    down: { title: '°F', labels: TEMPERATURES.map(String) },
    where: (p) => minus(`${p.inputs.tempF} °F, ${p.inputs.windMph} mph`),
    precision: 'to the whole degree the chart prints',
    digits: 1,
  },
  printedName: 'answers in the chart',
  source: (
    <>
      The answers are typed from the {link(windChart, 'Wind Chill Chart')} of the US National Weather Service.
    </>
  ),
  warning: 'The formula above may be broken on purpose. For real weather use weather.gov.',
  lesson: (printed, tests) =>
    tests.share >= printed.share
      ? 'Here the AI’s tests did better. They were written while looking at correct code. Exercise 4 is about what happens when they are not.'
      : 'Here the printed answers did better.',
  lookup: (first, notices, of, needed) => (
    <p>
      <strong>If you look up only one number.</strong> Of the 216 answers, the one at {first.inputs.tempF} °F
      and {first.inputs.windMph} mph is the one to check: on its own it notices {notices} of the {of} mistakes
      that could be planted here. {inWords(needed).replace(/^./, (c) => c.toUpperCase())} answers notice
      everything the whole chart can.
    </p>
  ),
  reply: () => import('virtual:reply/wind-chill'),
};

const sea: ExerciseText = {
  n: 2,
  slug: 'sea-depth',
  program: { make: makeSea, sites: seaSites, source: seaSource },
  printed: seaDepth,
  opening: '6:21/no minus',
  title: () => 'How deep is the instrument? A pressure gauge knows only pressure.',
  about:
    'Depth of the sea from pressure in decibars and latitude, UNESCO 1983. A longer formula, with numbers as small as 0.00000000000000182. Its minus sign is missing.',
  listing: {
    breaks: [
      { before: '/ 57.29578', on: 'phone' },
      { before: '* (1 + (5.2788e-3', on: 'always' },
      { before: '+ 2.36e-5', on: 'phone' },
      { before: '+ 1.092e-6', on: 'always' },
      { before: '(((-1.82e-15', on: 'phone' },
      { before: '+ 2.279e-10', on: 'phone' },
      { before: '- 2.2512e-5', on: 'always' },
      { before: '+ 9.72659', on: 'phone' },
    ],
  },
  table: {
    caption: 'The printed table: depth in metres.',
    across: {
      title: 'Across: latitude in degrees. Down: pressure in decibars.',
      labels: LATITUDES.map(String),
    },
    down: {
      title: 'dbar',
      labels: [...new Set(seaDepth.slice(0, -1).map((p) => String(p.inputs.decibars)))],
    },
    where: (p) => `${p.inputs.decibars} decibars, latitude ${p.inputs.latitudeDeg}°`,
    precision: 'to the centimetre the table prints',
    digits: 3,
    after: ['The check value for programmers, 10,000 decibars at 30°:'],
  },
  printedName: 'answers in the table',
  source: (
    <>
      The table and check value are printed in {link(unesco, 'UNESCO Technical Papers in Marine Science 44')}.
    </>
  ),
  warning: 'The formula above may be broken on purpose. Do not take a depth from this page.',
  lesson: (printed) => {
    const missed = printed.planted - printed.rows.filter((r) => r.outcome === 'noticed').length;
    return `${inWords(missed).replace(/^./, (c) => c.toUpperCase())} mistakes get past both. All are small slips in the later digits, and none moves any depth in the table, down to ten kilometres, by as much as a millimetre.`;
  },
  reply: () => import('virtual:reply/sea-depth'),
};

const person = (p: (typeof kidneyEgfr)[number]) =>
  `${p.inputs.female ? 'Woman' : 'Man'} of ${p.inputs.age}, ${Number(p.inputs.creatinine).toFixed(2)} mg/dL`;
const kidney: ExerciseText = {
  n: 3,
  slug: 'kidney-egfr',
  program: { make: makeKidney, sites: kidneySites, source: kidneySource },
  printed: kidneyEgfr,
  opening: '7:27/max',
  title: () => 'Ten printed patients stand guard over one formula.',
  about:
    'How well kidneys filter, estimated from a blood test: the CKD-EPI equation of 2021. One “min” has become a “max”.',
  listing: {
    breaks: [
      { before: '? 0.7', on: 'phone' },
      { before: '? -0.241', on: 'phone' },
      { before: '/ kappa', on: 'phone' },
      { before: '* Math.min', on: 'phone' },
      { before: '** alpha', on: 'phone' },
      { before: '* Math.max', on: 'always' },
      { before: '** -1.2', on: 'phone' },
      { before: '* 0.9938', on: 'phone' },
      { before: '? base', on: 'phone' },
    ],
  },
  table: {
    caption: 'The test patients that the US National Kidney Foundation gives to laboratories.',
    across: {
      title:
        'In mL/min/1.73 m². The creatinine for the two patients of 17 is ours; the source leaves it blank.',
      labels: ['printed'],
    },
    down: { title: 'patient', labels: kidneyEgfr.map(person) },
    where: person,
    precision: 'to the whole number the source prints',
    digits: 1,
  },
  printedName: 'printed answers',
  source: (
    <>Printed on page 2 of the foundation’s {link(kidneyTicket, 'example ticket')} for laboratory software.</>
  ),
  warning: 'This formula may be broken on purpose. Never use this page for anybody’s care.',
  lesson: () =>
    'Again the AI’s tests notice more. They ask for more patients than the source prints, and the model knew this equation by heart.',
  reply: () => import('virtual:reply/kidney-egfr'),
};

mount(
  'Exercises',
  <>
    <ExerciseSection text={wind} />
    <ExerciseSection text={sea} />
    <ExerciseSection text={kidney} />
    <Numbered
      n={4}
      id="mistake-first"
      title="The mistake came first. Do the tests still notice?"
      note={
        <p>
          The second set was added after the result of the first was known.{' '}
          <a href={inRepository('study/mistake-first/RULE.md')}>First rule</a>,{' '}
          <a href={inRepository('study/mistake-first/RULE-2.md')}>second rule</a>, both committed before their
          runs. More on <a href="./study">the study page</a>.
        </p>
      }
    >
      <p class="about">
        In exercises 1 to 3 the AI wrote its tests while looking at correct code. Here the same model was
        given code that already had a slip in it, and asked for tests in the same words. 48 times.
      </p>
      <BothRows />
      <InWords />
      <p>
        The published worked examples notice all 48, by construction: only mistakes that they notice were
        drawn. Checking the code against the report is the part that a person, or a tool that opens the
        report, has to do.
      </p>
      <AllCases />
    </Numbered>
    <Numbered
      n={5}
      id="your-code"
      title="Now your own code."
      note={
        <p>
          A list of known answers starts programs on your computer, as a test suite does. Run only lists you
          trust; <code>run --dry</code> shows what would be started.
        </p>
      }
    >
      <OwnCode />
    </Numbered>
  </>,
);
