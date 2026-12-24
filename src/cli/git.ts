/** Asks git when each published value and each code file arrived. Reads only; names and authors are never looked at. */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import type { Check } from '../core/check.ts';
import type { History, Repository } from '../core/lint.ts';

/** Commits read back for one list at most. */
const MOST_COMMITS = 2000;

function git(folder: string, args: string[], input?: string): Buffer {
  return execFileSync('git', ['-c', 'core.quotePath=false', ...args], {
    cwd: folder,
    input,
    maxBuffer: 1 << 30,
    stdio: ['pipe', 'pipe', 'ignore'],
  });
}
const text = (folder: string, args: string[]) => git(folder, args).toString('utf8').trim();

// Windows and macOS may name one folder in two ways.
const within = (root: string, path: string) =>
  relative(realpathSync(root), realpathSync(path)).replaceAll('\\', '/');

/**
 * The commit a reader can look these files up in. `changed` is true when one of them is no longer what the commit holds.
 * Nothing outside a repository, or when the commit does not have one of the files.
 * `besides` is given when the list starts programs, whose own files are not known: then a change to any file of the
 * repository counts, except to the page that is about to be written.
 */
export function commitOf(
  files: readonly string[],
  besides?: string,
): { commit: string; changed: boolean } | undefined {
  try {
    const root = text(dirname(files[0] as string), ['rev-parse', '--show-toplevel']);
    const names = files.map((f) => within(root, f));
    const held = new Set(text(root, ['ls-tree', '-r', '--name-only', 'HEAD']).split('\n'));
    if (!names.every((name) => held.has(name))) return undefined;
    const changed = text(root, ['diff', '--name-only', 'HEAD']).split('\n').filter(Boolean);
    const page = besides && existsSync(besides) ? within(root, besides) : undefined;
    return {
      commit: text(root, ['rev-parse', '--short', 'HEAD']),
      changed: changed.some((name) => (besides ? name !== page : names.includes(name))),
    };
  } catch {
    return undefined;
  }
}

/** Whether a value stands in a text on its own: -19 is not in "-196", nor in "-19.5". */
export function holdsValue(source: string, check: Pick<Check, 'expected' | 'printed'>): boolean {
  const { expected, printed } = check;
  const forms = [
    printed,
    typeof expected === 'number' ? String(expected) : undefined,
    typeof expected === 'string' ? expected : undefined,
  ];
  return forms.some((form) => {
    if (!form) return false;
    const literal = form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(
      `(?<![\\p{L}\\p{N}_.])${/^[-+]/.test(form) ? '(?<!\\d\\s*)' : ''}${literal}(?![\\p{L}\\p{N}_]|\\.\\d)`,
      'u',
    ).test(source);
  });
}

interface Version {
  commit: string;
  path: string;
}

/** Every version of a file, oldest first, followed through renames. */
function versions(root: string, file: string): Version[] {
  const log = text(root, [
    'log',
    '--follow',
    '--name-only',
    '--format=%x01%H',
    `-${MOST_COMMITS}`,
    '--',
    file,
  ]);
  return log
    .split('\x01')
    .filter(Boolean)
    .map((entry) => {
      const [commit = '', ...names] = entry.trim().split(/\n+/);
      return { commit, path: names[0] ?? file };
    })
    .reverse();
}

/** The contents of many versions, read in one go. */
function contents(root: string, wanted: Version[]): string[] {
  const all = git(root, ['cat-file', '--batch'], wanted.map((v) => `${v.commit}:${v.path}\n`).join(''));
  const out: string[] = [];
  let at = 0;
  for (const _ of wanted) {
    const end = all.indexOf(10, at);
    const [, kind, size] = all.subarray(at, end).toString('utf8').split(' ');
    if (kind !== 'blob') {
      out.push('');
      at = end + 1;
      continue;
    }
    out.push(all.subarray(end + 1, end + 1 + Number(size)).toString('utf8'));
    at = end + 2 + Number(size);
  }
  return out;
}

/**
 * The history of a list. `evidence` are the files where its values are written (the list, and data files it reads);
 * `code` are the files that compute them.
 */
export function readHistory(
  checks: readonly Check[],
  evidence: readonly string[],
  code: readonly string[],
): History {
  const none = (whyNot: string): History => ({ usable: false, whyNot, valueFirstSeen: {}, codeAdded: {} });
  const folder = dirname(evidence[0] ?? '.');
  let root: string;
  try {
    root = text(folder, ['rev-parse', '--show-toplevel']);
  } catch (e) {
    return none(
      (e as NodeJS.ErrnoException).code === 'ENOENT'
        ? 'Git is not installed, so nothing says when the values arrived.'
        : 'This folder is not in a git repository, so nothing says when the values arrived.',
    );
  }
  try {
    if (text(root, ['rev-parse', '--is-shallow-repository']) === 'true')
      return none(
        'This is a shallow clone, so older commits are missing. Run "git fetch --unshallow" and try again.',
      );
    const inside = (path: string) => within(root, path);
    const files = evidence.map(inside).filter((f) => !f.startsWith('..'));
    const order = new Map(
      text(root, ['rev-list', '--reverse', 'HEAD'])
        .split('\n')
        .map((c, i) => [c, i]),
    );
    const each = files.map((f) => versions(root, f));
    if (!each[0]?.length)
      return none('The list is not committed yet, so nothing says when the values arrived.');
    const history = each.flat();
    history.sort((a, b) => (order.get(a.commit) ?? 0) - (order.get(b.commit) ?? 0));
    const texts = contents(root, history);
    const today = evidence.map((f) => readFileSync(f, 'utf8'));

    const result: History = { usable: true, valueFirstSeen: {}, codeAdded: {}, notWritten: [] };
    for (const check of checks) {
      if (!today.some((t) => holdsValue(t, check))) {
        result.notWritten?.push(check.id);
        continue;
      }
      // A short number such as 5 turns up everywhere, so the id must be there too if the list spells ids out.
      const spelled = today.some((t) => t.includes(check.id));
      const first = texts.findIndex(
        (t) => holdsValue(t, check) && (!spelled || files.length > 1 || t.includes(check.id)),
      );
      if (first >= 0) result.valueFirstSeen[check.id] = (history[first] as Version).commit.slice(0, 7);
    }
    for (const file of code) {
      const added = versions(root, inside(file))[0];
      if (added) result.codeAdded[inside(file)] = added.commit.slice(0, 7);
    }
    return result;
  } catch {
    return none('Git could not read the history of the list.');
  }
}

/** Addresses that mean "this same project": its remotes and what its package files say. */
export function readRepository(folder: string): Repository {
  const urls = new Set<string>();
  const add = (u: unknown) => {
    // npm allows "owner/name" and "github:owner/name" for a repository on GitHub.
    if (typeof u === 'string' && u.trim())
      urls.add(u.trim().replace(/^(?:github:)?([\w-]+\/[\w.-]+)$/, 'https://github.com/$1'));
  };
  try {
    for (const line of text(folder, ['remote', '-v']).split('\n')) add(line.split(/\s+/)[1]);
  } catch {
    // No git, or no remote: the package file may still say.
  }
  for (let at = resolve(folder); ; at = dirname(at)) {
    const npm = join(at, 'package.json');
    const python = join(at, 'pyproject.toml');
    if (existsSync(npm)) {
      try {
        const { name, homepage, repository } = JSON.parse(readFileSync(npm, 'utf8'));
        add(homepage);
        add(repository?.url ?? repository);
        if (typeof name === 'string') add(`https://www.npmjs.com/package/${name}`);
      } catch {
        // A broken package.json is not this tool's business.
      }
    }
    if (existsSync(python)) {
      const urlsPart = /\[project\.urls\]([^[]*)/.exec(readFileSync(python, 'utf8'))?.[1] ?? '';
      for (const m of urlsPart.matchAll(/=\s*["']([^"']+)["']/g)) add(m[1]);
    }
    if (existsSync(npm) || existsSync(python) || existsSync(join(at, '.git')) || dirname(at) === at) break;
  }
  return { urls: [...urls] };
}
