// Weighs what each page of the built site needs before it can answer, compressed as a host sends it, and fails if a page
// grew past its limit or if the parser, the heaviest part, reached a page that does not need it.
import { readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { brotliCompressSync } from 'node:zlib';

const LIMITS = { index: 70, cases: 40, study: 40, proof: 170 };
const text = (file) => readFileSync(join('dist', file), 'utf8');
const weigh = (file) => brotliCompressSync(readFileSync(join('dist', file))).length / 1000;
// A message that only the parser holds.
const PARSER = 'Unterminated regular expression';

/** A script and every script it needs at once. What it asks for later, with import(), does not count. */
function needed(file, seen = new Set()) {
  if (seen.has(file)) return seen;
  seen.add(file);
  for (const [, to] of text(file).matchAll(/(?:from|import)\s*["'](\.[^"']+\.js)["']/g))
    needed(normalize(join(dirname(file), to)), seen);
  return seen;
}

let wrong = 0;
for (const [page, limit] of Object.entries(LIMITS)) {
  const first = [...text(`${page}.html`).matchAll(/<script[^>]*type="module"[^>]*src="\.\/([^"]+)"/g)];
  const files = new Set(first.flatMap(([, file]) => [...needed(file)]));
  const size = [...files].reduce((n, f) => n + weigh(f), 0);
  const parser = [...files].some((f) => text(f).includes(PARSER));
  const bad = size > limit || size === 0 || parser !== (page === 'proof');
  if (bad) wrong++;
  console.log(
    `${page.padEnd(8)}${size.toFixed(1).padStart(7)} KB of scripts, limit ${limit}${parser ? ', with the parser' : ''}${bad ? '   TOO MUCH, OR THE WRONG PARTS' : ''}`,
  );
}
const later = readFileSync('dist/sw.js', 'utf8').match(/\.\/assets\/run-[^"]+\.js/)?.[0];
if (later)
  console.log(
    `The 48 cases, fetched when asked for: ${weigh(later).toFixed(0)} KB (${statSync(join('dist', later)).size} bytes)`,
  );
process.exit(wrong ? 1 : 0);
