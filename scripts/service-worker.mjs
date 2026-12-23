// Writes dist/sw.js: precaches every built file so the site works with no connection after the first visit.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const walk = (d) =>
  readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk('dist')
  .filter((f) => !/\.(map|mp4|webm)$|sw\.js$/.test(f))
  .sort();
const hash = createHash('sha256');
for (const f of files) hash.update(f).update(readFileSync(f));
const version = hash.digest('hex').slice(0, 12);
const list = files.map((f) => `./${relative('dist', f).split('\\').join('/')}`);
const urls = ['./', ...list];
writeFileSync(
  'dist/sw.js',
  `const V = ${JSON.stringify(version)}, FILES = ${JSON.stringify(urls)};
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== V).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || caches.match(u.pathname.replace(/\\/?$/, '') + '.html') || undefined).then((hit) => hit || fetch(e.request)));
});
`,
);
console.log(`service worker: ${urls.length} files, version ${version}`);
