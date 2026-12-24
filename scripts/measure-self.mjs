// Asks of this tool what it asks of other code: plants every possible mistake in src/core, one at a time, and counts those that the
// published values in src/proof/checks.ts notice. Uses the built command line, so that the engine at work is not the one being broken.
// Writes docs/self-report.json, which the Proof page and docs/VALIDATION.md quote. Takes a minute or two.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const run = (...args) =>
  execFileSync(process.execPath, args, { stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1e9 });
run('scripts/build-lib.mjs', '--quiet');
const OUT = 'docs/self-report.json';
run(
  'bin/cli.js',
  'plant',
  'src/proof/checks.ts',
  '--code',
  'src/core/**/*.ts',
  '--max',
  '100000',
  '--out',
  OUT,
);
const report = JSON.parse(readFileSync(OUT, 'utf8'));
// One entry to a line: small, and still readable as a difference between two versions.
writeFileSync(OUT, `${JSON.stringify(report).replaceAll('},{', '},\n{')}\n`);
console.log(run('bin/cli.js', 'say', '--report', OUT).toString());
for (const { file, planted, noticed } of report.files)
  console.log(`${file.padEnd(28)}${String(noticed).padStart(5)} of ${String(planted).padStart(4)}`);
