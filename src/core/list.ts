/** Reads known-answers.json, the list for people who do not write TypeScript, and says how to repair a faulty one. */
import { mistyped, type Source, type Value } from './check.ts';

export interface JsCall {
  /** `file#export`, relative to the list. */
  js: string;
  args?: unknown[];
  /** Path into an object or list answer, for example `0.speed`. */
  pick?: string;
  /** How long to wait before giving up, 60 unless given. */
  seconds?: number;
}
export interface PythonCall {
  /** `file.py:function`, relative to the list. */
  python: string;
  args?: unknown[];
  kwargs?: Record<string, unknown>;
  pick?: string;
  seconds?: number;
}
export interface CommandCall {
  /** The program and its arguments, one text each. Never a line for a shell. */
  command: string[];
  /** Regular expression whose first bracket holds the number. Without it the output must hold exactly one number. */
  find?: string;
  stdin?: string;
  /** How long to wait before giving up. */
  seconds?: number;
}
export type Call = JsCall | PythonCall | CommandCall;

export interface DeclaredCheck {
  id: string;
  claim: string;
  source: Source;
  /** A number, text or true/false. The word "refuses" means the code must decline to answer. */
  expected: Value;
  printed?: string;
  tolerance?: number;
  toleranceReason?: string;
  unit?: string;
  /** Why the code differs from the source. Needs `codeGives`, the answer that the reason explains. */
  knownDifference?: string;
  codeGives?: Value;
  /** Why `expected` is not the number in `printed`. */
  conversion?: string;
  inputs?: Record<string, Value>;
  run: Call;
}
export interface DeclaredGroup {
  id: string;
  title: string;
  about: string;
  checks: DeclaredCheck[];
}
/** Places in a table where a value could be looked up, for the command `next`. */
export interface Grid {
  run: JsCall | PythonCall;
  /** Input name to the values printed along that side of the table, in the order the code takes them. */
  inputs: Record<string, Value[]>;
  /** The source's rounding: 1 for whole numbers, 0.01 for two decimals. */
  step: number;
}
export interface DeclaredList {
  knownAnswers: 1;
  /** Files to plant mistakes in. */
  code: string[];
  groups: DeclaredGroup[];
  grid?: Grid;
}

type Fields = Record<string, unknown>;
const isObject = (v: unknown): v is Fields => typeof v === 'object' && v !== null && !Array.isArray(v);
const isValue = (v: unknown): v is Value => ['number', 'string', 'boolean'].includes(typeof v);
const isText = (v: unknown): v is string => typeof v === 'string';
const isTexts = (v: unknown): v is string[] => Array.isArray(v) && v.every(isText);

const LIST = ['knownAnswers', 'code', 'groups', 'grid'];
const GROUP = ['id', 'title', 'about', 'checks'];
const CHECK = [
  'id',
  'claim',
  'source',
  'expected',
  'printed',
  'tolerance',
  'toleranceReason',
  'unit',
  'knownDifference',
  'codeGives',
  'conversion',
  'inputs',
  'run',
];
const SOURCE = ['title', 'where', 'url'];
const GRID = ['run', 'inputs', 'step'];
const CALLS = {
  js: ['js', 'args', 'pick', 'seconds'],
  python: ['python', 'args', 'kwargs', 'pick', 'seconds'],
  command: ['command', 'find', 'stdin', 'seconds'],
};

/** Letters to change, add or drop to turn one word into another. */
function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const following = [i];
    for (let j = 1; j <= b.length; j++)
      following[j] = Math.min(
        (row[j] as number) + 1,
        (following[j - 1] as number) + 1,
        (row[j - 1] as number) + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    row = following;
  }
  return row[b.length] as number;
}

/** What to call an input that the list gives only by position. */
const ordinal = (i: number) => `argument ${i + 1}`;

class Reader {
  readonly problems: string[] = [];

  fail(at: string, message: string): void {
    this.problems.push(at ? `${at}: ${message}` : message);
  }

  /** Unknown fields are usually typing mistakes, and a mistyped "tolerence" would silently mean zero. */
  known(at: string, fields: Fields, names: readonly string[]): void {
    for (const field of Object.keys(fields)) {
      if (names.includes(field)) continue;
      const nearest = [...names].sort(
        (a, b) =>
          distance(field.toLowerCase(), a.toLowerCase()) - distance(field.toLowerCase(), b.toLowerCase()),
      )[0] as string;
      const close = distance(field.toLowerCase(), nearest.toLowerCase()) <= 3;
      this.fail(
        at,
        `there is no field "${field}".${close ? ` Did you mean "${nearest}"?` : ` Use ${names.join(', ')}.`}`,
      );
    }
  }

  text(at: string, fields: Fields, name: string, example: string): void {
    if (!isText(fields[name]))
      this.fail(
        at,
        `"${name}" is missing or is not text. Add it, for example "${name}": ${JSON.stringify(example)}.`,
      );
  }

  optionalText(at: string, fields: Fields, names: string[]): void {
    for (const name of names)
      if (fields[name] !== undefined && !isText(fields[name]))
        this.fail(at, `"${name}" must be text in quotes.`);
  }

  call(at: string, run: unknown, kinds: (keyof typeof CALLS)[]): void {
    const forms =
      'Use {"js": "file.js#name", "args": [...]}, {"python": "file.py:name", "args": [...]} or {"command": ["program", "argument"]}.';
    if (!isObject(run))
      return void this.fail(at, `"run" is missing: how is your code's answer obtained? ${forms}`);
    const given = (Object.keys(CALLS) as (keyof typeof CALLS)[]).filter((k) => run[k] !== undefined);
    const [kind] = given;
    if (!kind || given.length > 1)
      return void this.fail(at, `"run" needs exactly one of "js", "python" and "command". ${forms}`);
    if (!kinds.includes(kind))
      return void this.fail(
        at,
        `"run" cannot be a command here, because mistakes can only be planted in JavaScript, TypeScript and Python.`,
      );
    this.known(`${at}, run`, run, CALLS[kind]);
    if (run.args !== undefined && !Array.isArray(run.args))
      this.fail(at, '"args" must be a list in square brackets.');
    if (run.kwargs !== undefined && !isObject(run.kwargs))
      this.fail(at, '"kwargs" must be an object in curly brackets.');
    this.optionalText(at, run, ['pick', 'find', 'stdin']);
    if (kind === 'js' && !(isText(run.js) && /^[^#]+#[\w$]+$/.test(run.js)))
      this.fail(at, `"js" must name a file and what it exports, for example "wind.js#windChill".`);
    if (kind === 'python' && !(isText(run.python) && /^.+\.py:[\p{L}_][\p{L}\p{N}_.]*$/u.test(run.python)))
      this.fail(at, `"python" must name a file and a function in it, for example "wind.py:wind_chill".`);
    if (kind === 'command' && !(isTexts(run.command) && run.command.length > 0))
      this.fail(
        at,
        `"command" must be a list, one text for each word, for example ["Rscript", "model.R", "0", "15"]. It is never given to a shell.`,
      );
    // A timer cannot wait longer than 24 days, and would then not wait at all.
    if (
      run.seconds !== undefined &&
      !(typeof run.seconds === 'number' && run.seconds > 0 && run.seconds <= 86_400)
    )
      this.fail(at, '"seconds" must be a number above 0 and at most 86400, one day.');
    if (isText(run.find)) {
      try {
        const brackets = new RegExp(`${run.find}|`).exec('')?.length ?? 0;
        if (brackets < 2)
          this.fail(at, `"find" needs a bracket around the number, for example "chill = (\\\\S+)".`);
      } catch (e) {
        this.fail(at, `"find" is not a regular expression that can be used: ${(e as Error).message}`);
      }
    }
  }

  check(at: string, check: Fields): void {
    this.known(at, check, CHECK);
    this.text(at, check, 'claim', 'At 0 °F and a 15 mph wind the wind chill is -19 °F');
    this.optionalText(at, check, ['toleranceReason', 'unit', 'knownDifference', 'conversion']);
    if (check.knownDifference !== undefined && !isValue(check.codeGives))
      this.fail(
        at,
        '"knownDifference" needs "codeGives" beside it: the answer your code gives now, for example "codeGives": 3.2386. Without it this check could never fail again, whatever the code answers.',
      );
    if (check.codeGives !== undefined && check.knownDifference === undefined)
      this.fail(at, '"codeGives" belongs to a "knownDifference". Say why the code differs from the source.');
    if (typeof check.printed === 'number')
      this.fail(
        at,
        `"printed" must be in quotes, so that "2.50" keeps its last zero. Write "printed": "${check.printed}".`,
      );
    else this.optionalText(at, check, ['printed']);
    if (!isObject(check.source))
      this.fail(
        at,
        '"source" is missing. Say who printed the value: {"title": "...", "where": "...", "url": "https://..."}.',
      );
    else {
      this.known(`${at}, source`, check.source, SOURCE);
      this.text(at, check.source, 'title', 'NWS Wind Chill Chart');
      this.text(at, check.source, 'where', 'row 15 mph, column 0 °F');
      this.text(at, check.source, 'url', 'https://www.weather.gov/safety/cold-wind-chill-chart');
    }
    if (!isValue(check.expected))
      this.fail(
        at,
        '"expected" is missing. Give the published value, or "refuses" if the code should decline to answer.',
      );
    // Only the quotes are refused here. An expected value that is not the printed one is for `lint` to report.
    else if (isText(check.expected)) {
      const quoted = mistyped({ expected: check.expected });
      if (quoted) this.fail(at, quoted);
    }
    const { tolerance } = check;
    if (tolerance !== undefined && !(typeof tolerance === 'number' && tolerance >= 0))
      this.fail(at, '"tolerance" must be a number, 0 or more, without quotes.');
    else if (Number(tolerance) > 0 && !(isText(check.toleranceReason) && check.toleranceReason.trim()))
      this.fail(
        at,
        `"tolerance" is ${tolerance} but there is no "toleranceReason". Say why ${tolerance}${isText(check.unit) ? ` ${check.unit}` : ''} is right, for example "${reasonFor(Number(tolerance))}".`,
      );
    if (check.inputs !== undefined && !(isObject(check.inputs) && Object.values(check.inputs).every(isValue)))
      this.fail(at, '"inputs" must give each input a number, text, true or false.');
    this.call(at, check.run, ['js', 'python', 'command']);
  }

  grid(grid: unknown): void {
    if (!isObject(grid))
      return void this.fail(
        'grid',
        'this must be an object: {"run": {...}, "inputs": {"tempF": [40, 35]}, "step": 1}.',
      );
    this.known('grid', grid, GRID);
    this.call('grid', grid.run, ['js', 'python']);
    const { inputs, step } = grid;
    if (
      !isObject(inputs) ||
      Object.keys(inputs).length === 0 ||
      !Object.values(inputs).every((v) => Array.isArray(v) && v.length > 0 && v.every(isValue))
    )
      this.fail(
        'grid',
        '"inputs" must give each input the list of its values, for example {"tempF": [40, 35], "windMph": [5, 10]}.',
      );
    if (!(typeof step === 'number' && step > 0 && Number.isFinite(step)))
      this.fail('grid', '"step" must say how the source rounds: 1 for whole numbers, 0.01 for two decimals.');
  }
}

const reasonFor = (tolerance: number) => {
  const decimals = Math.round(-Math.log10(tolerance * 2));
  if (decimals === 0) return 'the source prints whole numbers';
  if (decimals === 1) return 'the source prints one decimal';
  if (decimals > 1 && decimals < 13) return `the source prints ${decimals} decimals`;
  return 'the source states this uncertainty on page 4';
};

/** `inputs` for a check that gives only positions. Lists and objects are written out, so that they can be compared. */
function inputsOf(run: Call): Record<string, Value> | undefined {
  if ('command' in run) return undefined;
  const plain = (v: unknown): Value => (isValue(v) ? v : JSON.stringify(v));
  const named = 'python' in run ? Object.entries(run.kwargs ?? {}) : [];
  const all = [...(run.args ?? []).map((a, i) => [ordinal(i), a] as const), ...named];
  return all.length ? Object.fromEntries(all.map(([k, v]) => [k, plain(v)])) : undefined;
}

export type ReadResult = { ok: true; list: DeclaredList } | { ok: false; problems: string[] };

/** Validates a list. Takes the parsed object or the text of the file; a byte order mark and CRLF do no harm. */
export function readList(json: unknown): ReadResult {
  let data = json;
  if (typeof json === 'string') {
    try {
      data = JSON.parse(json.replace(/^\uFEFF/, ''));
    } catch (e) {
      return {
        ok: false,
        problems: [
          `This is not valid JSON: ${(e as Error).message}. Look there for a missing comma or quote, or a comma after the last item.`,
        ],
      };
    }
  }
  const reader = new Reader();
  if (!isObject(data))
    return {
      ok: false,
      problems: ['A list starts with {"knownAnswers": 1, "code": [...], "groups": [...]}.'],
    };
  if (data.knownAnswers !== 1)
    reader.fail(
      '',
      data.knownAnswers === undefined
        ? 'The first line should be "knownAnswers": 1, the version of the format.'
        : `This list is written in version ${JSON.stringify(data.knownAnswers)} of the format. This program reads version 1.`,
    );
  reader.known('list', data, LIST);
  if (data.code !== undefined && !isTexts(data.code))
    reader.fail('', '"code" must be a list of file names, for example ["wind.js"].');
  if (data.grid !== undefined) reader.grid(data.grid);
  if (!Array.isArray(data.groups))
    reader.fail('', '"groups" is missing: a list of groups, each with its "checks".');
  for (const [i, group] of (Array.isArray(data.groups) ? data.groups : []).entries()) {
    const at = isObject(group) && isText(group.id) ? group.id : `group ${i + 1}`;
    if (!isObject(group)) {
      reader.fail(at, 'this must be an object with "id", "title", "about" and "checks".');
      continue;
    }
    reader.known(at, group, GROUP);
    reader.text(at, group, 'id', 'chart');
    reader.text(at, group, 'title', 'National Weather Service chart');
    if (group.about !== undefined) reader.optionalText(at, group, ['about']);
    if (!Array.isArray(group.checks)) reader.fail(at, '"checks" is missing: a list of checks.');
    for (const [j, check] of (Array.isArray(group.checks) ? group.checks : []).entries()) {
      const id = isObject(check) && isText(check.id) && check.id.trim() ? check.id : '';
      const where = `${at} / ${id || `check ${j + 1}`}`;
      if (!isObject(check)) reader.fail(where, 'this must be an object.');
      else {
        if (!id)
          reader.fail(
            where,
            '"id" is missing. Give each check a short name of its own, for example "nws-0-15".',
          );
        reader.check(where, check);
      }
    }
  }
  if (reader.problems.length > 0) return { ok: false, problems: reader.problems };

  const list = data as unknown as DeclaredList;
  const groups = list.groups.map((g) => ({
    ...g,
    about: g.about ?? '',
    checks: g.checks.map((c) => (c.inputs ? c : { ...c, inputs: inputsOf(c.run) })),
  }));
  return { ok: true, list: { ...list, code: list.code ?? codeOf(groups), groups } };
}

/** Validates the grid of a table that is kept in a file of its own. */
export function readGrid(json: unknown): { ok: true; grid: Grid } | { ok: false; problems: string[] } {
  const reader = new Reader();
  reader.grid(json);
  return reader.problems.length > 0
    ? { ok: false, problems: reader.problems }
    : { ok: true, grid: json as Grid };
}

/** Without "code", mistakes go into the files the checks call. */
function codeOf(groups: DeclaredGroup[]): string[] {
  const files = groups.flatMap((g) =>
    g.checks.flatMap(({ run }) =>
      'js' in run
        ? [run.js.split('#')[0] as string]
        : 'python' in run
          ? [run.python.slice(0, run.python.lastIndexOf(':'))]
          : [],
    ),
  );
  return [...new Set(files)];
}

/** `pick` names something the answer does not have. A mistake in the list, never a refusal by the code. */
export class NothingToPick extends Error {}

/** Walks into an answer: `pick(answer, "0.speed")` is `answer[0].speed`. Where there is no answer it stops. */
export function pick(answer: unknown, path: string | undefined): unknown {
  if (!path) return answer;
  return path.split('.').reduce<unknown>((value, step) => {
    if (isRefusal(value)) return value;
    if (typeof value !== 'object' || !(step in (value as object)))
      throw new NothingToPick(`The answer has no "${step}" to pick (looking for "${path}").`);
    return (value as Record<string, unknown>)[step];
  }, answer);
}

/** An answer that is not one: NaN, null or undefined. */
export const isRefusal = (answer: unknown): boolean =>
  answer === null || answer === undefined || (typeof answer === 'number' && Number.isNaN(answer));

/** Turns what the code returned into something a check can compare, or explains why it cannot be. */
export function asValue(answer: unknown): Value {
  if (isValue(answer)) return answer;
  if (typeof answer === 'bigint') return Number(answer);
  if (answer === null || answer === undefined) throw new Error('The code returned nothing.');
  throw new Error(
    `The code returned ${Array.isArray(answer) ? 'a list' : 'an object'}, not one value. Use "pick" to say which part, for example "pick": "0".`,
  );
}

/**
 * Runs a call and applies the list's meaning of "refuses": NaN, null, undefined and an error all count as declining, and
 * nothing else does.
 */
export async function answerFor(expected: Value, call: () => unknown): Promise<Value> {
  if (expected !== 'refuses') return asValue(await call());
  let answer: unknown;
  try {
    answer = await call();
  } catch (e) {
    if (e instanceof NothingToPick) throw e;
    return 'refuses';
  }
  return isRefusal(answer) ? 'refuses' : asValue(answer);
}
