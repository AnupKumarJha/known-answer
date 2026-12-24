// Scores the 48 mistake-first replies again with Vitest itself and compares with study/mistake-first/results.csv.
// Every test file runs twice: on the code it was written for, which is wrong, and on the correct code.
// node scripts/study/score.mjs
import { spawnSync } from 'node:child_process';
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { ARMS, correct, FIRST, reply, root, wrong } from './files.mjs';

const folder = mkdtempSync(join(tmpdir(), 'known-answer-score-'));
try {
  symlinkSync(resolve(root, 'node_modules'), join(folder, 'node_modules'));
  writeFileSync(join(folder, 'package.json'), '{"type":"module"}');
  writeFileSync(join(folder, 'vitest.config.mjs'), 'export default { test: { maxWorkers: 2 } };');
  for (const { cases } of ARMS)
    for (const c of cases)
      for (const [which, code] of [
        ['wrong', wrong(c.id)],
        ['right', correct(c.formula)],
      ]) {
        const at = join(folder, c.id, which);
        mkdirSync(at, { recursive: true });
        copyFileSync(code, join(at, `${c.formula}.ts`));
        const text = /```\w*\r?\n([\s\S]*?)\r?\n```/.exec(reply(c.id))[1];
        writeFileSync(join(at, 'reply.test.ts'), `${text}\n`);
      }
  const out = join(folder, 'out.json');
  spawnSync('npx', ['vitest', 'run', '--reporter=json', `--outputFile=${out}`], {
    cwd: folder,
    stdio: 'ignore',
  });
  const results = new Map(
    JSON.parse(readFileSync(out, 'utf8')).testResults.map((f) => {
      const at = dirname(f.name);
      return [`${basename(dirname(at))}/${basename(at)}`, f.assertionResults.map((t) => t.status)];
    }),
  );

  const lines = [
    'arm,id,formula,line,operator,was,now,tests,does_not_see,notices,defends,broken,not_run,noticed',
  ];
  for (const { arm, cases } of ARMS)
    for (const c of cases) {
      const [w, r] = ['wrong', 'right'].map((which) => results.get(`${c.id}/${which}`));
      const ran = w.map((s, i) => [s, r[i]]).filter(([s]) => s === 'passed' || s === 'failed');
      const n = (a, b) => ran.filter(([s, t]) => s === a && t === b).length;
      const notices = n('failed', 'passed');
      lines.push(
        [
          arm,
          c.id,
          c.formula,
          c.line,
          c.operator,
          c.was,
          c.now,
          ran.length,
          n('passed', 'passed'),
          notices,
          n('passed', 'failed'),
          n('failed', 'failed'),
          w.length - ran.length,
          notices ? 'yes' : 'no',
        ].join(','),
      );
    }
  // Fields that hold a comma or start like a formula are written in more than one way, so only the counts are compared.
  const counts = (line) => [line.split(',')[1], ...line.split(',').slice(-7)].join(',');
  const kept = readFileSync(join(FIRST, 'results.csv'), 'utf8').trim().split(/\r?\n/);
  const differ = kept.filter((line, i) => counts(line) !== counts(lines[i] ?? ''));
  const total = (arm) => lines.filter((l) => l.startsWith(arm) && l.endsWith('yes')).length;
  console.log(
    `Noticed: ${total('famous')} of 24 famous, ${total('obscure')} of 24 little known. ${kept.length - 1 - differ.length} of ${kept.length - 1} cases have the counts in results.csv.`,
  );
  for (const line of differ) console.log(`DIFFERS ${line}`);
  process.exitCode = differ.length || lines.length !== kept.length ? 1 : 0;
} finally {
  rmSync(folder, { recursive: true, force: true });
}
