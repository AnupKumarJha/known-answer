// Run after "score.mjs score". RULE.md says that all attempts are listed, and score.mjs lists only those that brought a reply.
// This adds a row with the class "blocked" for every attempt that the provider's safeguard stopped (replies/code/MODEL/NAME.blocked.txt).
// Nothing else in results.csv is changed.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { here, MODELS } from './score.mjs';

const file = join(here, 'results.csv');
const [head, ...lines] = readFileSync(file, 'utf8').trim().split('\n');
const columns = head.split(',');
const formulas = JSON.parse(readFileSync(join(here, 'formulas.json'), 'utf8'));
const place = (kind, model, formula, attempt) =>
  [kind === 'code' ? 0 : 1, MODELS.indexOf(model), formulas.findIndex((f) => f.id === formula), Number(attempt) || 0];
const rows = lines
  .filter((line) => !line.includes(',blocked,'))
  .map((line) => {
    // The first five fields; only the field of science can be in quotes.
    const [, kind, formula, model, attempt] = /^(\w+),([\w-]+),(?:"[^"]*"|[^,]*),([\w-]+),(\d*),/.exec(line);
    return { line, at: place(kind, model, formula, attempt) };
  });
for (const model of MODELS)
  for (const f of formulas)
    for (const attempt of [1, 2, 3]) {
      if (!existsSync(join(here, 'replies/code', model, `${f.id}-${attempt}.blocked.txt`))) continue;
      const row = { kind: 'code', formula: f.id, field: f.field, model, attempt, class: 'blocked', printed: f.printed.value };
      row.remark = "no reply: stopped by the provider's safeguard";
      const line = columns.map((c) => (String(row[c] ?? '').includes(',') ? `"${row[c]}"` : (row[c] ?? ''))).join(',');
      rows.push({ line, at: place('code', model, f.id, attempt) });
    }
rows.sort((a, b) => a.at.map((x, i) => x - b.at[i]).find((x) => x) ?? 0);
writeFileSync(file, `${[head, ...rows.map((r) => r.line)].join('\n')}\n`);
console.log(`${rows.length} rows, ${rows.filter((r) => r.line.includes(',blocked,')).length} of them blocked`);
