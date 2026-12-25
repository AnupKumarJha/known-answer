// The files under study/ are evidence: rules fixed before a run, replies kept word for word, scores. A formatter once rewrote them,
// so their fingerprints are kept in study/MANIFEST.sha256 and a test compares them. Run this only when evidence is added on purpose:
// it refuses to change the fingerprint of a file that is already sealed.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const manifest = 'study/MANIFEST.sha256';
const OPEN = new Set(['study/TIMESTAMPS.md', 'study/CORRECTIONS.md']); // lists that grow
// Folders of a run that is still going on: node scripts/seal-evidence.mjs --not study/some-folder
const later = process.argv[2] === '--not' ? process.argv.slice(3) : [];
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
const sealed = new Map(
  existsSync(manifest)
    ? readFileSync(manifest, 'utf8')
        .trim()
        .split('\n')
        .map((line) => [line.slice(66), line.slice(0, 64)])
    : [],
);
const now = new Map();
for (const path of walk('study').sort()) {
  if (path === manifest || OPEN.has(path)) continue;
  if (!sealed.has(path) && later.some((folder) => path.startsWith(`${folder}/`))) continue;
  now.set(path, createHash('sha256').update(readFileSync(path)).digest('hex'));
}
const changed = [...sealed].filter(([path, hash]) => now.get(path) !== hash).map(([path]) => path);
if (changed.length) {
  console.error(
    `Sealed evidence changed or missing:\n  ${changed.join('\n  ')}\nRestore it with: git checkout -- study`,
  );
  process.exit(1);
}
writeFileSync(manifest, `${[...now].map(([path, hash]) => `${hash}  ${path}`).join('\n')}\n`);
console.log(`${now.size} files sealed, ${now.size - sealed.size} of them new`);
