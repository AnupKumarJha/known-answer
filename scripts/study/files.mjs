// What the scripts in this folder share: the 48 mistake-first cases and where their files are.
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export const root = resolve(import.meta.dirname, '../..');
export const FIRST = resolve(root, 'study/mistake-first');
const json = (name) => JSON.parse(readFileSync(resolve(FIRST, name), 'utf8'));

export const ARMS = [
  { arm: 'famous', cases: json('cases.json'), formulas: ['wind-chill', 'sea-depth', 'kidney-egfr'] },
  {
    arm: 'obscure',
    cases: json('cases-2.json'),
    formulas: ['minnesota-peak-flow', 'wisconsin-peak-flow', 'new-mexico-mean-flow'],
  },
];
export const correct = (formula) => {
  const famous = resolve(root, `src/formulas/${formula}.ts`);
  return existsSync(famous) ? famous : resolve(FIRST, `obscure/${formula}.ts`);
};
export const wrong = (id) => resolve(FIRST, `wrong/${id}.ts`);
export const reply = (id) => readFileSync(resolve(FIRST, `replies/${id}.reply.txt`), 'utf8');
