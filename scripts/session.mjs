// Records what the commands of Exercise 5 really print, in an empty folder, for the first page.
// `node scripts/session.mjs` writes src/web/session.json; with --check it fails if the words on the page are out of date.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const file = join(root, 'src/web/session.json');
const folder = mkdtempSync(join(tmpdir(), 'known-answer-'));
const env = { ...process.env, NO_COLOR: '1' };
const session = {};
try {
  for (const command of ['init', 'run', 'plant', 'next'])
    session[command] = execFileSync(process.execPath, [join(root, 'bin/cli.js'), command], {
      cwd: folder,
      env,
      encoding: 'utf8',
    });
} finally {
  rmSync(folder, { recursive: true });
}
const text = `${JSON.stringify(session, null, 2)}\n`;
if (!process.argv.includes('--check')) writeFileSync(file, text);
else if (readFileSync(file, 'utf8') !== text) {
  console.error(
    'The output shown on the first page is not what the commands print. Run: node scripts/session.mjs',
  );
  process.exit(1);
}
