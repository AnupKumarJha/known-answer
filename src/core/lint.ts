/**
 * Questions the evidence, not the code: does each published value come from outside, does its tolerance fit the
 * source, and could a program that computes nothing pass? A finding is something to look at, never an accusation.
 */
import { type Check, type Group, mistyped, slack, type Value } from './check.ts';
import { EXAMPLES, type Example } from './lint-examples.ts';
import { printedValue, roundingHalfWidth, type Width } from './width.ts';

export type { Example } from './lint-examples.ts';

export type RuleId =
  | 'no-outside-source'
  | 'own-repository'
  | 'ai-is-not-a-source'
  | 'duplicate-id'
  | 'not-a-number'
  | 'not-the-printed-value'
  | 'cannot-fail'
  | 'tolerance-without-reason'
  | 'wider-than-the-source'
  | 'too-small-to-tell'
  | 'stopped-clock'
  | 'echo'
  | 'one-operating-point'
  | 'copy'
  | 'same-commit';

export interface Rule {
  id: RuleId;
  title: string;
  why: string;
  /** A list that sets the rule off, and one like it that does not. The test suite runs both. */
  fires: Example;
  quiet: Example;
}

/** Addresses that mean "this same project": its repository, homepage and package page. */
export interface Repository {
  urls: string[];
}

/** What git says about when values and code arrived. Commits are given by their short name. */
export interface History {
  usable: boolean;
  whyNot?: string;
  /** Check id to the first commit whose list holds its value. A value not committed yet has no entry. */
  valueFirstSeen: Record<string, string>;
  /** Code file to the commit that added it. */
  codeAdded: Record<string, string>;
  /** Checks whose value is worked out by the list and written nowhere, so git cannot date it. */
  notWritten?: string[];
}

export interface Facts {
  repository?: Repository;
  history?: History;
}

export interface Finding {
  rule: RuleId;
  /** `fix`: the evidence does not count as it stands. `look`: often fine, worth a minute. */
  level: 'fix' | 'look';
  group?: string;
  checks: string[];
  saw: string;
  matters: string;
  todo: string;
}

export interface LintReport {
  findings: Finding[];
  /** Rules that lacked what they need. That is not a pass. */
  cannotTell: { rule: RuleId; why: string }[];
}

/** Chat assistants. An answer from one is not a publication, even when it names one. */
const ASSISTANTS = [
  'chatgpt.com',
  'chat.openai.com',
  'claude.ai',
  'gemini.google.com',
  'bard.google.com',
  'aistudio.google.com',
  'copilot.microsoft.com',
  'perplexity.ai',
  'poe.com',
  'grok.com',
  'chat.deepseek.com',
  'chat.mistral.ai',
  'chat.qwen.ai',
  'kimi.com',
  'meta.ai',
  'you.com',
  'phind.com',
  'character.ai',
  'huggingface.co/chat',
];
const LOCAL = new Set(['localhost', '127.0.0.1', '0.0.0.0', '[::1]']);

type NumericCheck = Check & { expected: number };
const isNumeric = (c: Check): c is NumericCheck =>
  typeof c.expected === 'number' && Number.isFinite(c.expected) && !(Number(c.tolerance) < 0);
const toleranceOf = (c: Check) => (Number.isFinite(c.tolerance) ? (c.tolerance as number) : 0);
/** Distance within which the shared rule accepts an answer. */
const reach = (c: NumericCheck) => toleranceOf(c) + slack(c.expected);
const accepts = (c: NumericCheck, v: number) => Math.abs(v - c.expected) <= reach(c);
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function parseUrl(url: string): URL | undefined {
  try {
    return new URL(url);
  } catch {
    return undefined;
  }
}
const hostOf = (url: URL) => url.hostname.toLowerCase().replace(/^www\./, '');

type Emit = (finding: Omit<Finding, 'rule'>) => void;
type Cannot = (why: string) => void;
type Inspect = (groups: Group[], facts: Facts, emit: Emit, cannot: Cannot) => void;

const eachCheck =
  (inspect: (check: Check, group: Group, emit: Emit) => void): Inspect =>
  (groups, _facts, emit) => {
    for (const g of groups) for (const c of g.checks) inspect(c, g, emit);
  };

const noOutsideSource = eachCheck((c, g, emit) => {
  const url = parseUrl(c.source.url);
  if (url?.protocol === 'file:') return; // own-repository says it better
  const missing = !url || !/^https?:$/.test(url.protocol);
  if (!missing && c.source.where.trim() !== '') return;
  emit({
    level: 'fix',
    group: g.id,
    checks: [c.id],
    saw: missing
      ? `${c.id} has no web address for its source.`
      : `${c.id} does not say where in "${c.source.title}" the value is printed.`,
    matters: 'Nobody else can find the number and compare it.',
    todo: missing
      ? 'Give the address of the publication, starting with https://.'
      : 'Give the page, table, example or record number.',
  });
});

/** The addresses under which a repository or package is also served. */
function sameProject(repository: Repository): (url: URL) => boolean {
  const places: { host: string; path: string }[] = [];
  const add = (host: string, path: string) => places.push({ host, path: path.toLowerCase() });
  for (const text of repository.urls) {
    // git@github.com:owner/name.git, git+https://..., ssh://git@...
    const url = parseUrl(text.replace(/^git\+/, '').replace(/^(?:ssh:\/\/)?git@([^:/]+)[:/]/, 'https://$1/'));
    if (!url) continue;
    const host = hostOf(url);
    const [owner, name] = url.pathname
      .replace(/^\//, '')
      .replace(/\.git$|\/$/g, '')
      .split('/');
    if (/^(github|gitlab|bitbucket|codeberg)\.(com|org)$/.test(host)) {
      if (!owner || !name) continue;
      add(host, `/${owner}/${name}`);
      add('raw.githubusercontent.com', `/${owner}/${name}`);
      add('cdn.jsdelivr.net', `/gh/${owner}/${name}`);
      add('raw.githack.com', `/${owner}/${name}`);
      add(`${owner.toLowerCase()}.${host.split('.')[0]}.io`, `/${name}`);
    } else if (host === 'npmjs.com') {
      const pkg = url.pathname.replace('/package', '');
      add(host, url.pathname);
      add('unpkg.com', pkg);
      add('cdn.jsdelivr.net', `/npm${pkg}`);
    } else add(host, url.pathname.replace(/\/$/, ''));
  }
  return (url) => {
    const path = url.pathname.toLowerCase();
    return places.some(
      (p) =>
        p.host === hostOf(url) &&
        path.startsWith(p.path) &&
        // "/me/tool" is not "/me/toolbox"; "unpkg.com/tool@1.0" is "/tool".
        /^($|[/@.])/.test(path.slice(p.path.length)),
    );
  };
}

const ownRepository: Inspect = (groups, { repository }, emit, cannot) => {
  if (!repository || repository.urls.length === 0)
    cannot(
      'No repository address was found in package.json or in git, so only local addresses were looked for.',
    );
  const same = sameProject(repository ?? { urls: [] });
  eachCheck((c, g, report) => {
    const url = parseUrl(c.source.url);
    if (!url || !(url.protocol === 'file:' || LOCAL.has(url.hostname) || same(url))) return;
    report({
      level: 'fix',
      group: g.id,
      checks: [c.id],
      saw: `The source of ${c.id} is this same project (${c.source.url}).`,
      matters: 'A program that agrees with its own files has not been checked against anything.',
      todo: 'Name the publication the number came from. If it came from this program, remove the check.',
    });
  })(groups, {}, emit, cannot);
};

const aiIsNotASource = eachCheck((c, g, emit) => {
  const url = parseUrl(c.source.url);
  if (!url) return;
  const address = hostOf(url) + url.pathname;
  if (!ASSISTANTS.some((a) => address === a || address.startsWith(`${a}/`) || hostOf(url).endsWith(`.${a}`)))
    return;
  emit({
    level: 'fix',
    group: g.id,
    checks: [c.id],
    saw: `The source of ${c.id} is a conversation with an AI (${hostOf(url)}).`,
    matters: 'The same kind of model may have written the code, so the two can share one mistake.',
    todo: 'Open the publication the assistant named and read the number there.',
  });
});

const duplicateId: Inspect = (groups, _facts, emit) => {
  const times = new Map<string, number>();
  for (const g of groups) for (const c of g.checks) times.set(c.id, (times.get(c.id) ?? 0) + 1);
  for (const [id, n] of times)
    if (n > 1)
      emit({
        level: 'fix',
        checks: [id],
        saw: `The id "${id}" is used ${n} times.`,
        matters: 'A report could not say which of them failed.',
        todo: 'Give each check its own id.',
      });
};

const notANumber = eachCheck((c, g, emit) => {
  const bad = [c.expected, c.tolerance].find((v) => typeof v === 'number' && !Number.isFinite(v));
  const negative = Number(c.tolerance) < 0;
  const quoted = typeof c.expected === 'string' ? mistyped(c) : undefined;
  if (quoted)
    return emit({
      level: 'fix',
      group: g.id,
      checks: [c.id],
      saw: `In ${c.id}, ${quoted}`,
      matters: 'A text never equals a number, so no answer can match it.',
      todo: 'Take the quotes away.',
    });
  if (bad === undefined && !negative) return;
  emit({
    level: 'fix',
    group: g.id,
    checks: [c.id],
    saw: negative
      ? `The tolerance of ${c.id} is below zero (${c.tolerance}).`
      : `The ${bad === c.expected || Number.isNaN(c.expected) ? 'expected value' : 'tolerance'} of ${c.id} is ${bad}, which is not a number that can be compared.`,
    matters: 'No answer can ever match it.',
    todo: 'Enter the number as the source prints it. If the code should decline to answer, expect "refuses".',
  });
});

const notThePrintedValue: Inspect = (groups, _facts, emit, cannot) => {
  const unread: string[] = [];
  eachCheck((c, g, report) => {
    if (!isNumeric(c) || c.printed === undefined) return;
    const { conversion, ...plain } = c;
    const value = printedValue(c.printed);
    if (value === undefined && !conversion?.trim()) unread.push(c.id);
    if (value === undefined || !mistyped(plain)) return;
    const saw = `The source of ${c.id} prints ${c.printed}, and the code is compared with ${c.expected}`;
    if (conversion?.trim())
      report({
        level: 'look',
        group: g.id,
        checks: [c.id],
        saw: `${saw}. The list says why: ${conversion.trim().replace(/[.!?]*$/, '.')}`,
        matters: 'A slip in the conversion would look like a published value.',
        todo: `Work out ${c.expected} from ${c.printed} yourself, once.`,
      });
    else
      report({
        level: 'fix',
        group: g.id,
        checks: [c.id],
        saw: `${saw}.`,
        matters: 'An answer that matches it does not match what was published.',
        todo: 'Read the source again and correct the wrong one. If the source uses another unit, say how it was converted in "conversion".',
      });
  })(groups, {}, emit, cannot);
  if (unread.length)
    cannot(
      `For ${plural(unread.length, 'check')} (${short(unread)}) the printed text is not one number, so it was not compared with the expected value.`,
    );
};

const cannotFail = eachCheck((c, g, emit) => {
  if (c.knownDifference === undefined || c.codeGives !== undefined) return;
  emit({
    level: 'fix',
    group: g.id,
    checks: [c.id],
    saw: `${c.id} gives a reason for differing from ${c.printed ?? c.expected}, but not the answer that the reason explains.`,
    matters: 'It would pass with any answer at all, however far away.',
    todo: 'Write the answer your code gives beside the reason, as "codeGives". If the code moves away from it, the check fails.',
  });
});

const toleranceWithoutReason = eachCheck((c, g, emit) => {
  if (!(Number(c.tolerance) > 0) || c.toleranceReason?.trim()) return;
  emit({
    level: 'fix',
    group: g.id,
    checks: [c.id],
    saw: `${c.id} accepts answers up to ${c.tolerance} away and gives no reason.`,
    matters: 'A tolerance chosen because the check passes with it proves nothing.',
    todo: 'Say why, for example "the source prints one decimal". If there is no reason, make it smaller.',
  });
});

/** The source's own rounding, from the printed text or else from the number itself. */
function widthOf(c: NumericCheck): Width | undefined {
  try {
    // After a conversion the printed digits are in another unit and say nothing about this number.
    return c.conversion?.trim() ? undefined : roundingHalfWidth(c.printed ?? String(c.expected));
  } catch {
    return undefined;
  }
}

const widerThanTheSource: Inspect = (groups, _facts, emit, cannot) => {
  const unclear: string[] = [];
  eachCheck((c, g, report) => {
    if (!isNumeric(c) || toleranceOf(c) === 0) return;
    const width = widthOf(c);
    const tolerance = toleranceOf(c);
    if (width && tolerance <= width.half * (1 + 1e-9)) return;
    const zeros = /0+$/.exec(String(Math.abs(c.expected)))?.[0].length ?? 0;
    if (!width || (width.ambiguous && tolerance <= width.half * 10 ** zeros * (1 + 1e-9))) {
      unclear.push(c.id);
      return;
    }
    const times = tolerance / width.half;
    const says =
      width.from === 'last digit' ? 'its own rounding can hide at most' : 'it states an uncertainty of';
    report({
      level: 'look',
      group: g.id,
      checks: [c.id],
      saw: `The source of ${c.id} prints ${c.printed ?? c.expected}, so ${says} ${width.half}. The tolerance is ${tolerance}, ${times >= 1.95 ? `${Number(times.toPrecision(2))} times as wide` : 'a little wider'}.`,
      matters: 'Answers that the source itself would call wrong are accepted.',
      todo: `Use ${width.half}. If the wider value has a good reason, the reason should say what it is.`,
    });
  })(groups, {}, emit, cannot);
  if (unclear.length)
    cannot(
      `For ${plural(unclear.length, 'check')} (${short(unclear)}) the printed text does not show how far the source rounded.`,
    );
};

const tooSmallToTell = eachCheck((c, g, emit) => {
  if (!isNumeric(c) || c.expected === 0 || Math.abs(c.expected) >= 1e-10) return;
  emit({
    level: 'fix',
    group: g.id,
    checks: [c.id],
    saw: `${c.id} expects ${c.expected}, and every check allows 0.000000000001 for computer rounding.`,
    matters:
      Math.abs(c.expected) <= slack(c.expected)
        ? 'An answer of 0 would pass.'
        : 'That allowance is more than one percent of the value.',
    todo: `State the value in its printed power of ten, for example ${mantissa(c.expected)} in units of 1e${exponent(c.expected)}, and let the check return the answer in the same unit.`,
  });
});
const exponent = (v: number) => Number(v.toExponential().split('e')[1]);
const mantissa = (v: number) => v.toExponential().split('e')[0];

const short = (ids: string[]) => ids.slice(0, 4).join(', ') + (ids.length > 4 ? ' and others' : '');

/** The constant that the most checks would accept, found by sliding a line over the accepted ranges. */
function bestConstant(checks: NumericCheck[]): { value: number; passes: NumericCheck[] } {
  const ends = checks.flatMap((c) => [
    { at: c.expected - reach(c), step: 1 },
    { at: c.expected + reach(c), step: -1 },
  ]);
  ends.sort((a, b) => a.at - b.at || b.step - a.step);
  let depth = 0;
  let deepest = 0;
  let range: [number, number] = [0, 0];
  ends.forEach((end, i) => {
    depth += end.step;
    if (depth > deepest) {
      deepest = depth;
      range = [end.at, ends[i + 1]?.at ?? end.at];
    }
  });
  const [low, high] = range;
  const average = checks.reduce((a, c) => a + c.expected, 0) / checks.length;
  const middle = low + (high - low) / 2;
  // Prefer the constants a reader would think of: zero, the mean, then the shortest number in the range.
  const rounded = Array.from({ length: 17 }, (_, i) => Number(middle.toPrecision(i + 1)));
  const value = [0, average, ...rounded].find((v) => v >= low && v <= high) ?? middle;
  return { value, passes: checks.filter((c) => accepts(c, value)) };
}

const stoppedClock: Inspect = (groups, _facts, emit) => {
  const todo = 'Add published values from other places in the source, where the answer is clearly different.';
  for (const g of groups) {
    const flagged = new Set<string>();
    const numeric = g.checks.filter(isNumeric);
    const report = (value: string, passes: Check[], of: number, kind: string) => {
      if (of < 3 || passes.length * 2 < of) return;
      for (const c of passes) flagged.add(c.id);
      const all = passes.length === of;
      emit({
        level: all ? 'fix' : 'look',
        group: g.id,
        checks: passes.map((c) => c.id),
        saw: `A program that always answers ${value} would pass ${all ? `all ${of}` : `${passes.length} of the ${of}`} ${kind} in "${g.title}".`,
        matters: 'A stopped clock is right twice a day. These checks could not tell it from a working one.',
        todo,
      });
    };
    if (numeric.length > 0) {
      const { value, passes } = bestConstant(numeric);
      const average = numeric.reduce((a, c) => a + c.expected, 0) / numeric.length;
      const note = value === 0 ? '' : value === average ? ', their average' : '';
      report(`${Number(value.toPrecision(6))}${note}`, passes, numeric.length, 'numeric checks');
    }
    const words = g.checks.filter((c) => typeof c.expected !== 'number');
    const common = mostCommon(words.map((c) => c.expected));
    if (common !== undefined)
      report(
        JSON.stringify(common),
        words.filter((c) => c.expected === common),
        words.length,
        'yes-or-no and text checks',
      );
    for (const c of numeric) {
      if (c.expected === 0 || Math.abs(c.expected) > toleranceOf(c) || flagged.has(c.id)) continue;
      emit({
        level: 'look',
        group: g.id,
        checks: [c.id],
        saw: `An answer of 0 would pass ${c.id}: it expects ${c.expected} and accepts ${c.tolerance} either way.`,
        matters: 'Code that returns nothing useful would still agree with the source here.',
        todo: 'Narrow the tolerance to what the source prints, or pick a place where the answer is larger.',
      });
    }
  }
};

function mostCommon(values: Value[]): Value | undefined {
  const counts = new Map<Value, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0];
}

const echo: Inspect = (groups, _facts, emit, cannot) => {
  const silent: string[] = [];
  for (const g of groups) {
    const numeric = g.checks.filter(isNumeric);
    if (numeric.length < 2) continue;
    const names = new Set(numeric.flatMap((c) => Object.keys(c.inputs ?? {})));
    if (names.size === 0) silent.push(g.title);
    for (const name of names) {
      const passes = numeric.filter((c) => {
        const input = c.inputs?.[name];
        return typeof input === 'number' && accepts(c, input);
      });
      if (passes.length * 2 < numeric.length) continue;
      emit({
        level: 'look',
        group: g.id,
        checks: passes.map((c) => c.id),
        saw: `A program that returned ${name} unchanged would pass ${passes.length} of the ${numeric.length} numeric checks in "${g.title}".`,
        matters: 'At these places the formula does almost nothing, so almost nothing is checked.',
        todo: `Add values where the answer is far from ${name}.`,
      });
    }
  }
  if (silent.length) cannot(noInputs(silent));
};
const noInputs = (titles: string[]) =>
  `${plural(titles.length, 'group')} (${short(titles)}) ${titles.length === 1 ? 'does' : 'do'} not say what went in. Add "inputs" to its checks.`;

const oneOperatingPoint: Inspect = (groups, _facts, emit, cannot) => {
  const silent: string[] = [];
  for (const g of groups) {
    const given = g.checks.filter((c) => c.inputs && Object.keys(c.inputs).length > 0);
    if (g.checks.length >= 3 && given.length === 0) silent.push(g.title);
    if (given.length < 3) continue;
    const names = [...new Set(given.flatMap((c) => Object.keys(c.inputs ?? {})))];
    const holders = (name: string) => given.filter((c) => c.inputs?.[name] !== undefined);
    const still = names.filter(
      (name) => holders(name).length >= 3 && new Set(holders(name).map((c) => c.inputs?.[name])).size === 1,
    );
    if (still.length === 0) continue;
    const everything = still.length === names.length;
    const list = still.map((name) => `${name} (${String(holders(name)[0]?.inputs?.[name])})`).join(', ');
    emit({
      level: 'look',
      group: g.id,
      checks: holders(still[0] as string).map((c) => c.id),
      saw: everything
        ? `All checks in "${g.title}" use the same inputs: ${list}.`
        : `In "${g.title}" ${still.length === 1 ? 'one input never changes' : 'some inputs never change'}: ${list}.`,
      matters: `A mistake in how ${still.length === 1 ? 'that input is' : 'those inputs are'} used could cancel out or stay out of sight.`,
      todo: `Add a published value with a different ${still[0]}. The command "next" can say which one would help most.`,
    });
  }
  if (silent.length) cannot(noInputs(silent));
};

const copy: Inspect = (groups, _facts, emit) => {
  const seen = new Map<string, Check[]>();
  const file = (key: string, c: Check) => {
    const same = seen.get(key) ?? [];
    if (!same.includes(c)) seen.set(key, [...same, c]);
  };
  for (const g of groups)
    for (const c of g.checks) {
      // Letter case and punctuation do not make a new claim; the signs in "a + b" and "a - b" do.
      const words = c.claim
        .toLowerCase()
        .replace(/[\s.,;:!?"'“”‘’]+/g, ' ')
        .trim();
      if (words) file(`claim ${words}`, c);
      const inputs = Object.entries(c.inputs ?? {}).sort(([a], [b]) => (a < b ? -1 : 1));
      if (inputs.length) file(`inputs ${g.id} ${JSON.stringify([inputs, c.expected])}`, c);
    }
  const told = new Set<string>();
  for (const [key, checks] of seen) {
    const ids = checks.map((c) => c.id);
    if (checks.length < 2 || told.has(ids.join())) continue;
    told.add(ids.join());
    emit({
      level: 'look',
      checks: ids,
      saw: `${short(ids)} ${key.startsWith('claim') ? 'make the same claim' : 'have the same inputs and the same expected value'}.`,
      matters: 'The count of checks grows, and what they would notice does not.',
      todo: 'Keep one. If they compare different things, say so in their claims.',
    });
  }
};

const sameCommit: Inspect = (groups, { history }, emit, cannot) => {
  if (!history?.usable) {
    cannot(history?.whyNot ?? 'The history of the list was not read.');
    return;
  }
  const ids = groups.flatMap((g) => g.checks.map((c) => c.id));
  const unwritten = history.notWritten ?? [];
  if (unwritten.length)
    cannot(
      `${plural(unwritten.length, 'value')} (${short(unwritten)}) ${unwritten.length === 1 ? 'is' : 'are'} worked out by the list and not written in it, so git cannot say when ${unwritten.length === 1 ? 'it' : 'they'} arrived.`,
    );
  const fresh = ids.filter((id) => !history.valueFirstSeen[id] && !unwritten.includes(id));
  if (fresh.length)
    cannot(
      `${plural(fresh.length, 'value')} (${short(fresh)}) ${fresh.length === 1 ? 'is' : 'are'} not committed yet.`,
    );
  for (const commit of new Set(Object.values(history.codeAdded))) {
    const together = ids.filter((id) => history.valueFirstSeen[id] === commit);
    if (together.length === 0) continue;
    const one = together.length === 1;
    emit({
      level: 'look',
      checks: together,
      saw: `${one ? '1 published value' : `${together.length} published values`} arrived in the same commit as the code that computes ${one ? 'it' : 'them'} (${commit}).`,
      matters:
        "That is normal when one person or one AI writes both in a sitting. It is also what it looks like when expected values are copied from the program's own output.",
      todo: one
        ? 'Open the source and read the number off yourself.'
        : 'Open the source for two or three of them and read the number off yourself.',
    });
  }
};

const INSPECTIONS: Record<RuleId, { title: string; why: string; inspect: Inspect }> = {
  'no-outside-source': {
    title: 'No outside source',
    why: 'A value nobody can look up is not evidence.',
    inspect: noOutsideSource,
  },
  'own-repository': {
    title: 'The source is this same project',
    why: 'Agreement with your own files is agreement with yourself.',
    inspect: ownRepository,
  },
  'ai-is-not-a-source': {
    title: 'The source is a chat with an AI',
    why: 'The model that wrote the code can repeat its mistake in the answer.',
    inspect: aiIsNotASource,
  },
  'duplicate-id': {
    title: 'One id, two checks',
    why: 'Reports point at checks by id.',
    inspect: duplicateId,
  },
  'not-a-number': {
    title: 'Expected value cannot be compared',
    why: 'Nothing can match a missing or endless number.',
    inspect: notANumber,
  },
  'not-the-printed-value': {
    title: 'Expected value is not the printed one',
    why: 'Two digits swapped while typing, and the code is compared with a number nobody published.',
    inspect: notThePrintedValue,
  },
  'cannot-fail': {
    title: 'A stated difference that hides any answer',
    why: 'A reason explains one answer, not every answer.',
    inspect: cannotFail,
  },
  'tolerance-without-reason': {
    title: 'A tolerance with no reason',
    why: 'A tolerance can be widened until any answer passes.',
    inspect: toleranceWithoutReason,
  },
  'wider-than-the-source': {
    title: 'Tolerance wider than the source printed',
    why: 'The source says how far it rounded; more than that hides differences.',
    inspect: widerThanTheSource,
  },
  'too-small-to-tell': {
    title: 'Value too small for the comparison',
    why: 'The allowance for computer rounding is as large as the value.',
    inspect: tooSmallToTell,
  },
  'stopped-clock': {
    title: 'A constant answer would pass',
    why: 'Zero, the average or any fixed number should not agree with a list of published values.',
    inspect: stoppedClock,
  },
  echo: {
    title: 'The input itself would pass',
    why: 'Where the answer equals an input, the formula is not tested.',
    inspect: echo,
  },
  'one-operating-point': {
    title: 'An input that never changes',
    why: 'A formula can be right at one place and wrong everywhere else.',
    inspect: oneOperatingPoint,
  },
  copy: {
    title: 'The same check again',
    why: 'Fifty copies are one check.',
    inspect: copy,
  },
  'same-commit': {
    title: 'Values and code arrived together',
    why: 'Worth opening the source for two or three of them.',
    inspect: sameCommit,
  },
};

/** Every rule, with an example that sets it off and one that does not. */
export const RULES: readonly Rule[] = (Object.keys(INSPECTIONS) as RuleId[]).map((id) => ({
  id,
  title: INSPECTIONS[id].title,
  why: INSPECTIONS[id].why,
  ...EXAMPLES[id],
}));

/** Questions a list of known answers. Pass what is known about its repository and history; without it, two rules cannot tell. */
export function lint(groups: Group[], facts: Facts = {}): LintReport {
  const report: LintReport = { findings: [], cannotTell: [] };
  for (const [rule, { inspect }] of Object.entries(INSPECTIONS) as [RuleId, { inspect: Inspect }][])
    inspect(
      groups,
      facts,
      (f) => report.findings.push({ rule, ...f }),
      (why) => report.cannotTell.push({ rule, why }),
    );
  return report;
}
