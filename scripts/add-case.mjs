// Adds another tool to the Cases page, or brings it up to date.
//   node scripts/add-case.mjs ../its-folder --line "One sentence on what it does." [--site https://its.address]
// Without --site the address is taken to be https://NAME.vercel.app.
// Copies its built list (lib/known-answers.js if there is one, otherwise lib/proof.js) after checking that a browser can run it and that nothing in it fails.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { runAll, summarise } from '../lib/index.js';

const root = resolve(import.meta.dirname, '..');
const listFile = join(root, 'cases/cases.json');
const stop = (why) => {
  console.error(why);
  process.exit(1);
};
const option = (name) => {
  const at = process.argv.indexOf(name);
  return at > 0 ? process.argv[at + 1] : undefined;
};
const [folder] = process.argv.slice(2);
const line = option('--line');
const site = option('--site');
if (!folder || folder.startsWith('--') || !line)
  stop(
    'Usage: node scripts/add-case.mjs ../its-folder --line "One sentence on what it does." [--site ADDRESS]',
  );
if (site !== undefined && !/^https:\/\/[^\s]+$/.test(site))
  stop('--site needs an address that starts with https://.');

const project = resolve(folder);
const read = (file) => readFileSync(join(project, file), 'utf8');
// A project whose own list needs something extra offers a copy in the shared format under the first name.
const built = ['lib/known-answers.js', 'lib/proof.js'].find((file) => existsSync(join(project, file)));
if (!built) stop(`${folder} has no lib/proof.js. Build it first: npm run build`);
const about = JSON.parse(read('package.json'));
const code = read(built);
const slug = about.name;
if (!/^[a-z0-9-]+$/.test(slug)) stop(`"${slug}" cannot be used in an address.`);
if (/(from\s*|import\s*\(?\s*)["']node:/.test(code)) stop(`${built} needs Node, so a browser cannot run it.`);

const folderPath = /(?:\/Users\/|\/home\/|[A-Z]:\\\\?Users\\\\?)[^\s'"]*/.exec(code)?.[0];
if (folderPath) stop(`${built} names a folder on the computer it was built on: ${folderPath}`);
const outside = /^\s*(?:import|export)\b[^;]*?\bfrom\s*["']([^."'/][^"']*)["']/m.exec(code)?.[1];
if (outside) stop(`${built} needs the package ${outside}, which a browser cannot fetch. Bundle it.`);

const { groups } = await import(pathToFileURL(join(project, built)).href);
if (!Array.isArray(groups) || groups.every((g) => g.checks.length === 0))
  stop(`${built} holds no known answers.`);
const result = summarise(await runAll(groups));
if (result.fail + result.error > 0) stop(`${result.fail + result.error} of its ${result.total} checks fail.`);

const git = (...args) => execFileSync('git', ['-C', project, ...args], { encoding: 'utf8' }).trim();
if (git('status', '--porcelain', '--untracked-files=no'))
  stop('It has changes that are not committed. Commit them first.');

// The project's own name as a reader sees it, from the first heading of its README.
const name = /^# (.+)$/m.exec(read('README.md'))?.[1]?.trim() ?? slug;
const repo = String(about.repository?.url ?? about.repository ?? '')
  .replace(/^git\+/, '')
  .replace(/\.git$/, '');
if (!repo.startsWith('https://')) stop('Its package.json names no public repository.');
const entry = {
  slug,
  name,
  line,
  site: site ?? `https://${slug}.vercel.app`,
  repo,
  module: `cases/${slug}/proof.js`,
  commit: git('rev-parse', 'HEAD'),
  sha256: createHash('sha256').update(code).digest('hex'),
  bytes: Buffer.byteLength(code),
  licence: about.license,
};
mkdirSync(join(root, 'cases', slug), { recursive: true });
writeFileSync(join(root, entry.module), code);
const list = JSON.parse(readFileSync(listFile, 'utf8'));
list.cases = [...list.cases.filter((c) => c.slug !== slug), entry].sort((a, b) =>
  a.name.localeCompare(b.name),
);
writeFileSync(listFile, `${JSON.stringify(list, null, 2)}\n`);
console.log(
  `${name}: ${result.match} of ${result.total} match, ${result.differs} differ. Added to the Cases page.`,
);
