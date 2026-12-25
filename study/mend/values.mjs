// Runs a function from a reply in a process of its own and says what it returns for a list of inputs.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { transform } from 'esbuild';

/** { values: [number, or null where it throws or gives no finite number] }, or { broken: why } if there is no function that runs. */
export async function values(code, name, points) {
  let js;
  try {
    js = (await transform(code, { loader: 'ts', format: 'esm' })).code;
  } catch (e) {
    return { broken: `does not parse: ${e.message.split('\n')[1] ?? e.message}` };
  }
  const folder = mkdtempSync(join(tmpdir(), 'values-'));
  writeFileSync(join(folder, 'code.mjs'), js);
  writeFileSync(
    join(folder, 'ask.mjs'),
    `let f; const say = (x) => { process.stdout.write('\\n@@' + JSON.stringify(x)); };
try { f = (await import('./code.mjs'))[${JSON.stringify(name)}]; } catch (e) { say({ broken: 'does not load: ' + e }); process.exit(); }
if (typeof f !== 'function') { say({ broken: 'does not export the function' }); process.exit(); }
say({ values: ${JSON.stringify(points)}.map((p) => { try { const r = f(...p); return typeof r === 'number' && Number.isFinite(r) ? r : null; } catch { return null; } }) });`,
  );
  const run = spawnSync(process.execPath, [join(folder, 'ask.mjs')], { encoding: 'utf8', timeout: 20_000 });
  rmSync(folder, { recursive: true, force: true });
  return run.stdout.includes('\n@@') ? JSON.parse(run.stdout.split('\n@@').at(-1)) : { broken: 'does not come to an end' };
}
