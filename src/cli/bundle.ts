/** Turns a list of known answers and the code it checks into one program with the switch inside. */
import { readFileSync } from 'node:fs';
import { basename, dirname, extname, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { compileFunction } from 'node:vm';
import { build, type Loader } from 'esbuild';
import { instrument } from '../core/instrument.ts';
import type { Site } from '../core/mistakes.ts';
import type { Switch } from '../core/switch.ts';

export interface Job {
  /** Source of a small module that imports what is needed and exports it. */
  entry: string;
  /** Folder the entry's imports are relative to. */
  folder: string;
  /** Absolute paths of the files that get mistakes planted in them. */
  targets?: readonly string[];
  /** Folder that file names in reports are relative to. Defaults to `folder`. */
  root?: string;
  /** Modules handed over by the caller through `require` instead of being bundled. */
  external?: string[];
  platform?: 'node' | 'browser';
}

export interface Built {
  /** The body of `function make($ka, require)`, which returns the entry's exports. Call it afresh for every mistake. */
  body: string;
  sites: Site[];
  /** Absolute paths of every bundled file outside node_modules. */
  inputs: string[];
}

const ENTRY = 'known-answers-entry.ts';

const LOADERS: Record<string, Loader> = {
  '.ts': 'ts',
  '.mts': 'ts',
  '.cts': 'ts',
  '.tsx': 'tsx',
  '.js': 'js',
  '.mjs': 'js',
  '.cjs': 'js',
  '.jsx': 'jsx',
};

/** `import.meta` is empty in a bundled program, so it is written out for each file. */
function withoutImportMeta(code: string, path: string): string {
  if (!code.includes('import.meta')) return code;
  return code
    .replaceAll('import.meta.url', JSON.stringify(pathToFileURL(path).href))
    .replaceAll('import.meta.dirname', JSON.stringify(dirname(path)))
    .replaceAll('import.meta.filename', JSON.stringify(path));
}

export async function buildSwitched(job: Job): Promise<Built> {
  const root = job.root ?? job.folder;
  const sites: Site[] = [];
  const rewritten = new Map<string, string>();
  // In the order of their names, so that places have the same numbers in every run.
  for (const path of [...(job.targets ?? [])].map((p) => resolve(p)).sort()) {
    const name = relative(root, path).replaceAll('\\', '/');
    const source = readFileSync(path, 'utf8').replace(/^\uFEFF/, '');
    const { code, sites: found } = instrument(source, name || basename(path), sites.length);
    rewritten.set(path, code);
    for (const site of found) sites.push(site);
  }
  const result = await build({
    stdin: {
      contents: job.entry,
      loader: 'ts',
      resolveDir: job.folder,
      sourcefile: ENTRY,
    },
    bundle: true,
    write: false,
    metafile: true,
    format: 'cjs',
    platform: job.platform ?? 'node',
    target: 'es2022',
    packages: job.platform === 'browser' ? 'bundle' : 'external',
    external: job.external,
    loader: { '.csv': 'text', '.txt': 'text' },
    logLevel: 'silent',
    plugins: [
      {
        name: 'known-answer',
        setup(b) {
          b.onLoad({ filter: /\.[cm]?[jt]sx?$/ }, ({ path }) => {
            const code = rewritten.get(path);
            if (code === undefined && path.includes('node_modules')) return undefined;
            const contents = withoutImportMeta(code ?? readFileSync(path, 'utf8'), path);
            return { contents, loader: LOADERS[extname(path)], resolveDir: dirname(path) };
          });
        },
      },
    ],
  }).catch((e: Error) => {
    if (/top-level await/i.test(e.message))
      throw new Error(
        'The code uses "await" outside a function. Move it into a function: the whole program must load afresh for every mistake.',
      );
    throw new Error(e.message.replace(/^Build failed with \d+ errors?:\n/, ''));
  });
  const code = result.outputFiles[0]?.text ?? '';
  const strict = code.startsWith('"use strict"') ? '"use strict";' : '';
  return {
    body: `${strict}const module={exports:{}},exports=module.exports;\n${code}\nreturn module.exports;`,
    sites,
    inputs: Object.keys(result.metafile.inputs)
      .filter((f) => !f.includes('node_modules') && !f.endsWith(ENTRY))
      .map((f) => resolve(f))
      .sort(),
  };
}

/** What a built program needs from outside, by name. */
export type Require = (id: string) => unknown;

/** Compiles a built program for this process. */
export function compile<T>(body: string, name = 'known-answers.js'): (ka: Switch, require: Require) => T {
  return compileFunction(body, ['$ka', 'require'], { filename: name }) as (ka: Switch, require: Require) => T;
}

/** The same program as text for a page: a module whose default export is `make`. */
export const asModule = (body: string): string => `export default function make($ka, require) {${body}}\n`;
