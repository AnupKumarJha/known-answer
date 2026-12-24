/** Reading numbers the way they are printed: how far a source rounded, and what a program's output says. */

export interface Width {
  /** The largest error the source's own rounding can hide. */
  half: number;
  from: 'last digit' | 'stated uncertainty';
  /** True for a whole number that ends in zeros: "300" may mean 300 exactly or 3 hundred. */
  ambiguous: boolean;
}

const MINUS = /[\u2212\u2012\u2013]/g;
const PRINTED = /^[+-]?(\d*)(?:\.(\d*))?(?:\((\d+)\))?(?:e([+-]?\d+))?$/i;

/** Removes what printing adds: a byte order mark, spaces inside numbers, thousands commas, the typeset minus sign. */
function plain(printed: string): string {
  const text = printed.replace(/[\s\uFEFF]/g, '').replace(MINUS, '-');
  const powers = text.replace(/[×x*·]10\^?([+-]?\d+)$/i, 'e$1');
  return /^[+-]?\d{1,3}(,\d{3})+(\.|\(|e|$)/i.test(powers) ? powers.replaceAll(',', '') : powers;
}

/** A printed number is short. The limit keeps a pasted page from being searched digit by digit. */
const parts = (printed: string) => (printed.length <= 200 ? PRINTED.exec(plain(printed)) : null);

/** The number that a printed text stands for, without its uncertainty; undefined if it is not one printed number. */
export function printedValue(printed: string): number | undefined {
  const m = parts(printed);
  if (!m || `${m[1]}${m[2] ?? ''}` === '') return undefined;
  const sign = plain(printed).startsWith('-') ? '-' : '';
  return Number(`${sign}${m[1] || 0}.${m[2] || 0}e${m[4] ?? 0}`);
}

/**
 * Half a unit in the last printed digit, or the uncertainty in brackets if the source states one.
 * "2.50" gives 0.005, "-19" gives 0.5, "6.674 30(15)e-11" gives 1.5e-15.
 * Throws a RangeError for text that is not one printed number.
 */
export function roundingHalfWidth(printed: string): Width {
  const m = parts(printed);
  const whole = m?.[1] ?? '';
  const decimals = m?.[2] ?? '';
  if (!m || whole + decimals === '')
    throw new RangeError(`"${printed.slice(0, 40)}" is not one printed number.`);
  const last = Number(m[4] ?? 0) - decimals.length;
  // Built as text so that the result is the double nearest to the decimal value, with no arithmetic in between.
  if (m[3]) return { half: Number(`${m[3]}e${last}`), from: 'stated uncertainty', ambiguous: false };
  const ambiguous = m[2] === undefined && m[4] === undefined && /[1-9]0+$/.test(whole);
  return { half: Number(`5e${last - 1}`), from: 'last digit', ambiguous };
}

export type Parsed = { ok: true; value: number } | { ok: false; why: string };

const no = (why: string): Parsed => ({ ok: false, why });

/** Reads one number from a program's output. Refuses anything that could be read in two ways, and says why. */
export function parseNumber(text: string): Parsed {
  const t = text
    .replace(/^\uFEFF/, '')
    .trim()
    .replace(MINUS, '-');
  const shown = `"${t.slice(0, 40)}${t.length > 40 ? '...' : ''}"`;
  if (t === '') return no('There is no text here to read a number from.');
  if (/^(nan|na)$/i.test(t)) return { ok: true, value: Number.NaN };
  if (/^[+-]?inf(inity)?$/i.test(t))
    return { ok: true, value: t.startsWith('-') ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY };
  if (/^[+-]?(\d+\.?\d*|\.\d+)([ed][+-]?\d+)?$/i.test(t)) {
    const value = Number(t.replace(/d/i, 'e'));
    if (Number.isFinite(value)) return { ok: true, value };
    return no(`${shown} is too large for a computer number.`);
  }
  if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t))
    return no(
      `${shown} has a thousands comma. Remove the thousands comma, or capture the number without it.`,
    );
  if (/^[+-]?[\d.]+,\d+$/.test(t))
    return no(`${shown} uses a comma as the decimal mark. Print the number with a point.`);
  if (/[^\P{Nd}0-9]/u.test(t))
    return no(`${shown} uses digits other than 0 to 9. Print the number with 0 to 9.`);
  return no(`${shown} is not a number.`);
}
