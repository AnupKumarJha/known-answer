/**
 * The kinds of mistake this tool plants: slips that happen when a formula is copied out of a paper into code.
 * The order of the kinds is fixed, because the random draws saved in study/ depend on it.
 */

export type Kind =
  | 'digit-swap'
  | 'digit-drop'
  | 'digit-double'
  | 'exponent-sign'
  | 'off-by-one'
  | 'unit-factor'
  | 'decimal-slip'
  | 'sign-lost'
  | 'arithmetic'
  | 'brackets'
  | 'boundary'
  | 'direction'
  | 'and-or'
  | 'cases-swapped'
  | 'min-max'
  | 'log-base'
  | 'rounding'
  | 'abs-lost'
  | 'angle-unit'
  | 'arguments-swapped';

export type Place =
  | 'number'
  | 'arithmetic'
  | 'compare'
  | 'logic'
  | 'minus'
  | 'cases'
  | 'brackets'
  | 'math'
  | 'angle-in'
  | 'angle-out'
  | 'index'
  | 'arguments';

/** One place in the source where a mistake can be planted. Lines and columns count from 1. */
export interface Site {
  id: number;
  file: string;
  line: number;
  column: number;
  /** Offsets of `text` in the source, for highlighting. */
  start: number;
  end: number;
  place: Place;
  text: string;
}

/** One mistake: what the switch does at `site` (`to`) and how a person would describe it (`was`, `now`). */
export interface Mistake {
  /** `file:line:column:kind:now`. The same mistake has the same key in every run. */
  key: string;
  site: number;
  kind: Kind;
  to: number | string;
  was: string;
  now: string;
  file: string;
  line: number;
  column: number;
}

/** Every kind, in words, with an example. The documentation table is made from this. */
export const KINDS: Readonly<Record<Kind, { title: string; example: string }>> = {
  'digit-swap': { title: 'two digits swapped', example: '0.6215 becomes 0.6125' },
  'digit-drop': { title: 'a digit dropped', example: '35.74 becomes 5.74' },
  'digit-double': { title: 'a digit typed twice', example: '0.16 becomes 0.166' },
  'exponent-sign': { title: 'the sign of an exponent flipped', example: '2.36e-5 becomes 2.36e5' },
  'off-by-one': { title: 'off by one', example: '365 becomes 366; x[i] becomes x[i + 1]' },
  'unit-factor': { title: 'the wrong unit factor', example: '3600 becomes 60; 273.15 becomes 0' },
  'decimal-slip': { title: 'the decimal point one place out', example: '35.75 becomes 3.575' },
  'sign-lost': { title: 'a minus sign lost', example: '-0.302 becomes 0.302' },
  arithmetic: { title: 'the wrong arithmetic sign', example: 'a + b becomes a - b' },
  brackets: { title: 'brackets left out', example: '(a + b) * c becomes a + b * c' },
  boundary: { title: 'a boundary moved', example: 'a < b becomes a <= b' },
  direction: { title: 'a comparison turned round', example: 'a < b becomes a > b' },
  'and-or': { title: 'and and or confused', example: 'a && b becomes a || b' },
  'cases-swapped': { title: 'the two cases of a choice swapped', example: 'c ? a : b becomes c ? b : a' },
  'min-max': { title: 'min and max confused', example: 'Math.min(a, b) becomes Math.max(a, b)' },
  'log-base': { title: 'the wrong logarithm', example: 'Math.log10(x) becomes Math.log(x)' },
  rounding: { title: 'the wrong rounding', example: 'Math.floor(x) becomes Math.ceil(x)' },
  'abs-lost': { title: 'an absolute value lost', example: 'Math.abs(x) becomes x' },
  'angle-unit': { title: 'degrees and radians confused', example: 'Math.sin(x) with x in degrees' },
  'arguments-swapped': { title: 'two arguments swapped', example: 'f(a, b) becomes f(b, a)' },
};

/** Conversion factors, and the factors people reach for instead. */
export const UNIT_SLIPS: ReadonlyMap<number, readonly number[]> = new Map([
  [3.6, [1, 1 / 3.6]], // km/h and m/s
  [60, [1, 3600]], // minutes and seconds, minutes and hours
  [3600, [1, 60]],
  [24, [1]],
  [1440, [1, 60]], // minutes in a day
  [86400, [1, 3600]], // seconds in a day
  [273.15, [0]], // Celsius and kelvin
  [10, [1, 100]],
  [100, [1, 1000]],
  [1000, [1, 100]],
  [0.1, [1]],
  [0.01, [1]],
  [0.001, [1]],
]);

/** Degrees in one radian's worth of degrees: the factor the `angle-unit` mistakes apply. */
export const RADIANS_PER_DEGREE = Math.PI / 180;

/** Writes a number as a person would type it: no leading zeros, a 0 before a bare point, no trailing point. */
const typed = (mantissa: string): string =>
  mantissa
    .replace(/^0+(?=\d)/, '')
    .replace(/^\./, '0.')
    .replace(/\.$/, '');

/** The same digits with the decimal point `by` places further right. */
function movePoint(mantissa: string, by: 1 | -1): string {
  const point = mantissa.indexOf('.');
  const digits = mantissa.replace('.', '');
  const at = (point < 0 ? digits.length : point) + by;
  if (at > digits.length) return `${digits}0`;
  const whole = at <= 0 ? '0' : digits.slice(0, at);
  const rest = at <= 0 ? '0'.repeat(-at) + digits : digits.slice(at);
  // "500" becomes "50", not "50.0"; "2.50" keeps the digits it had.
  return point < 0 && /^0*$/.test(rest) ? whole : `${whole}.${rest}`;
}

/**
 * Every mistake that can be planted at a decimal number, given its text in the source. Two slips that give the same
 * value count once, under the first kind. Hexadecimal, octal and binary numbers are left alone.
 */
export function numberMistakes(text: string): { kind: Kind; to: number; now: string }[] {
  if (!/^(\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(e[+-]?\d[\d_]*)?$/i.test(text)) return [];
  const [mantissa = '', exponent] = text.replaceAll('_', '').split(/e/i);
  const power = exponent === undefined ? undefined : Number(exponent);
  const tail = power === undefined ? '' : `e${power}`;
  const original = Number(mantissa + tail);
  const whole = /^\d+$/.test(mantissa) && power === undefined;

  const out: { kind: Kind; to: number; now: string }[] = [];
  const add = (kind: Kind, digits: string, end = tail) => {
    const now = typed(digits) + end;
    const to = Number(now);
    if (Number.isFinite(to) && to !== original && !out.some((m) => m.to === to)) out.push({ kind, to, now });
  };

  const places = [...mantissa].flatMap((c, i) => (c === '.' ? [] : [i]));
  places.slice(1).forEach((j, k) => {
    const i = places[k] as number;
    const c = [...mantissa];
    [c[i], c[j]] = [c[j] as string, c[i] as string];
    add('digit-swap', c.join(''));
  });
  if (places.length > 1)
    for (const i of places) add('digit-drop', mantissa.slice(0, i) + mantissa.slice(i + 1));
  for (const i of places) add('digit-double', mantissa.slice(0, i + 1) + mantissa.slice(i));
  if (power) add('exponent-sign', mantissa, `e${-power}`);
  if (whole && original <= 1000) {
    add('off-by-one', String(original + 1));
    if (original > 0) add('off-by-one', String(original - 1));
  }
  for (const factor of UNIT_SLIPS.get(original) ?? []) add('unit-factor', String(factor), '');
  if (power !== undefined) {
    add('decimal-slip', mantissa, `e${power + 1}`);
    add('decimal-slip', mantissa, `e${power - 1}`);
  } else if (!whole || original >= 10) {
    add('decimal-slip', movePoint(mantissa, 1));
    add('decimal-slip', movePoint(mantissa, -1));
  }
  return out;
}

const ARITHMETIC: Record<string, string> = {
  '+': '-',
  '-': '+',
  '*': '/',
  '/': '*',
  '%': '*',
  '**': '*',
  '//': '/', // Python only
};
const BOUNDARY: Record<string, string> = { '<': '<=', '<=': '<', '>': '>=', '>=': '>' };
const DIRECTION: Record<string, string> = {
  '<': '>',
  '<=': '>=',
  '>': '<',
  '>=': '<=',
  '===': '!==',
  '!==': '===',
  '==': '!=',
  '!=': '==',
};

/** Mathematical functions and what each is confused with. `identity` returns its argument unchanged. */
export const FUNCTION_SLIPS: Readonly<Record<string, readonly (readonly [Kind, string])[]>> = {
  min: [['min-max', 'max']],
  max: [['min-max', 'min']],
  log: [['log-base', 'log10']],
  log10: [['log-base', 'log']],
  log2: [['log-base', 'log']],
  floor: [
    ['rounding', 'ceil'],
    ['rounding', 'round'],
  ],
  ceil: [
    ['rounding', 'floor'],
    ['rounding', 'round'],
  ],
  round: [
    ['rounding', 'floor'],
    ['rounding', 'ceil'],
  ],
  trunc: [['rounding', 'round']],
  abs: [['abs-lost', 'identity']],
};

type Slip = readonly [kind: Kind, to: number | string, now: string];

function slipsAt(site: Site): Slip[] {
  const { text } = site;
  switch (site.place) {
    case 'number':
      return numberMistakes(text).map((m) => [m.kind, m.to, m.now]);
    case 'arithmetic': {
      // `+=` becomes `-=`: the site shows the whole sign, the switch only needs the operation.
      const assigns = text.endsWith('=');
      const to = ARITHMETIC[assigns ? text.slice(0, -1) : text] as string;
      return [['arithmetic', to, assigns ? `${to}=` : to]];
    }
    case 'compare': {
      const direction = DIRECTION[text] as string;
      const boundary = BOUNDARY[text];
      const turned: Slip = ['direction', direction, direction];
      return boundary ? [['boundary', boundary, boundary], turned] : [turned];
    }
    case 'minus':
      return [['sign-lost', 'lost', 'no minus']];
    case 'logic':
      return [text === '&&' ? ['and-or', '||', '||'] : ['and-or', '&&', '&&']];
    case 'cases':
      return [['cases-swapped', 'swapped', 'the two cases swapped']];
    case 'brackets':
      return [['brackets', 'removed', text.slice(1, -1).replace(/\s+/g, ' ').trim()]];
    case 'math':
      return (FUNCTION_SLIPS[text] ?? []).map(([kind, to]) => [kind, to, to === 'identity' ? 'nothing' : to]);
    case 'angle-in':
    case 'angle-out':
      return [
        ['angle-unit', 'to-radians', `${text}, angle × π/180`],
        ['angle-unit', 'to-degrees', `${text}, angle × 180/π`],
      ];
    case 'index':
      return [
        ['off-by-one', 1, `${text} + 1`],
        ['off-by-one', -1, `${text} - 1`],
      ];
    case 'arguments':
      return [['arguments-swapped', 'swapped', 'the first two arguments swapped']];
  }
}

/** Every single mistake for a set of places, in the order of the source. */
export function planMistakes(sites: readonly Site[]): Mistake[] {
  return sites.flatMap((site) =>
    slipsAt(site).map(([kind, to, now]) => ({
      key: `${site.file}:${site.line}:${site.column}:${kind}:${now}`,
      site: site.id,
      kind,
      to,
      was: site.text,
      now,
      file: site.file,
      line: site.line,
      column: site.column,
    })),
  );
}
