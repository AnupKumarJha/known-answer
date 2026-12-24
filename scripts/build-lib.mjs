// Bundles the library and the command-line tool with esbuild and emits type declarations.
import { execFileSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync } from 'node:fs';

const quiet = process.argv.includes('--quiet');
let esbuild;
try {
  esbuild = await import('esbuild');
} catch {
  // Installed without dev dependencies: nothing to build, the published package already contains lib/ and bin/.
  process.exit(0);
}
mkdirSync('lib', { recursive: true });
mkdirSync('bin', { recursive: true });
const shared = {
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  // The command line parses and bundles on the user's machine, so both are installed as dependencies.
  external: ['esbuild', '@babel/parser'],
  logLevel: quiet ? 'error' : 'info',
  loader: { '.csv': 'text', '.txt': 'text' },
};
await esbuild.build({
  ...shared,
  platform: 'neutral',
  entryPoints: {
    index: 'src/core/index.ts',
    plant: 'src/core/plant.ts',
    page: 'src/cli/page-script.ts',
    proof: 'src/proof/checks.ts',
    harness: 'src/proof/harness.ts',
  },
  outdir: 'lib',
});
if (existsSync('src/cli/main.ts')) {
  await esbuild.build({
    ...shared,
    entryPoints: { cli: 'src/cli/main.ts', worker: 'src/cli/worker.ts' },
    outdir: 'bin',
  });
  chmodSync('bin/cli.js', 0o755);
}
if (!quiet) execFileSync('npx', ['tsc', '-p', 'tsconfig.lib.json'], { stdio: 'inherit' });
