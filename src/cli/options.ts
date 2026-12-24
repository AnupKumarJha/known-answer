/** Reads the command line. */
import { parseArgs } from 'node:util';
import { MAX_MISTAKES, SEED } from '../core/measure.ts';
import { Unusable } from './unusable.ts';

const OPTIONS = {
  json: { type: 'boolean' },
  dry: { type: 'boolean' },
  show: { type: 'boolean' },
  help: { type: 'boolean', short: 'h' },
  version: { type: 'boolean', short: 'v' },
  code: { type: 'string', multiple: true },
  max: { type: 'string' },
  seed: { type: 'string' },
  inspect: { type: 'string' },
  inspected: { type: 'string' },
  'at-least': { type: 'string' },
  out: { type: 'string' },
  grid: { type: 'string' },
  limit: { type: 'string' },
  format: { type: 'string' },
  report: { type: 'string' },
} as const;

type Name = keyof typeof OPTIONS;

/** Which options each command takes, besides --json, --code and --help. */
const TAKES: Record<string, readonly Name[]> = {
  init: [],
  run: ['dry'],
  lint: [],
  plant: ['max', 'seed', 'inspect', 'inspected', 'at-least', 'out'],
  next: ['max', 'seed', 'grid', 'show', 'limit'],
  say: ['max', 'seed', 'format', 'report', 'inspected'],
  page: ['out', 'report'],
};
export const COMMANDS = Object.keys(TAKES);

export interface Options {
  command: string;
  list?: string;
  json: boolean;
  dry: boolean;
  show: boolean;
  help: boolean;
  version: boolean;
  code?: string[];
  max: number;
  seed: number;
  inspect?: number;
  inspected?: string;
  atLeast?: number;
  out?: string;
  grid?: string;
  limit?: number;
  format: 'text' | 'md' | 'json';
  report?: string;
}

function whole(name: string, text: string | undefined, least: number): number | undefined {
  if (text === undefined) return undefined;
  const n = Number(text);
  if (!/^\d+$/.test(text) || n < least || n > 0xffffffff)
    throw new Unusable(`--${name} needs a whole number, ${least} or more. "${text}" is not one.`);
  return n;
}

function share(text: string | undefined): number | undefined {
  if (text === undefined) return undefined;
  const n = /^\d+(\.\d+)?%$/.test(text) ? Number(text.slice(0, -1)) / 100 : Number(text || 'x');
  if (!(n >= 0 && n <= 1))
    throw new Unusable(`--at-least needs a share between 0 and 1, such as 0.9 or 90%. "${text}" is not one.`);
  return n;
}

/** Turns the words after the program's name into options, or says what is wrong with them. */
export function readOptions(argv: readonly string[]): Options {
  let parsed: ReturnType<typeof parseArgs<{ options: typeof OPTIONS; allowPositionals: true }>>;
  try {
    parsed = parseArgs({ args: [...argv], options: OPTIONS, allowPositionals: true });
  } catch (e) {
    throw new Unusable(`${(e as Error).message.split('. ')[0]}. See known-answer --help.`);
  }
  const { values: v, positionals } = parsed;
  const [command = '', list, extra] = positionals;
  if (command && !COMMANDS.includes(command))
    throw new Unusable(`There is no command "${command}". Use one of ${COMMANDS.join(', ')}.`);
  if (extra) throw new Unusable(`One list at a time: "${extra}" is one too many.`);
  if (command) {
    const allowed = new Set<string>([...(TAKES[command] ?? []), 'json', 'code', 'help', 'version']);
    const wrong = Object.keys(v).find((name) => !allowed.has(name));
    if (wrong) throw new Unusable(`"${command}" does not take --${wrong}. See known-answer --help.`);
  }
  const format = v.format ?? (v.json ? 'json' : 'text');
  if (format !== 'text' && format !== 'md' && format !== 'json')
    throw new Unusable(`--format is text, md or json. "${format}" is none of them.`);
  return {
    command,
    list,
    json: v.json ?? false,
    dry: v.dry ?? false,
    show: v.show ?? false,
    help: v.help ?? false,
    version: v.version ?? false,
    code: v.code?.flatMap((c) => c.split(',')).filter(Boolean),
    max: whole('max', v.max, 1) ?? MAX_MISTAKES,
    seed: whole('seed', v.seed, 0) ?? SEED,
    inspect: whole('inspect', v.inspect, 1),
    inspected: v.inspected,
    atLeast: share(v['at-least']),
    out: v.out,
    grid: v.grid,
    limit: whole('limit', v.limit, 1),
    format,
    report: v.report,
  };
}
