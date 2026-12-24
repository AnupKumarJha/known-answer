import { expect, it } from 'vitest';
import { lint } from '../src/core/lint.ts';
import { groups } from '../src/proof/checks.ts';

const { findings } = lint(groups, { repository: { urls: ['https://github.com/AnupKumarJha/known-answer'] } });

it('has nothing to fix in this project’s own list', () =>
  expect(findings.filter((f) => f.level === 'fix')).toEqual([]));
it('has only the findings that docs/VALIDATION.md explains', () =>
  expect(findings.map((f) => `${f.rule}: ${f.checks.join(', ')}`)).toEqual([
    'wider-than-the-source: strd-Mavro-sd',
    'wider-than-the-source: strd-Michelso-sd',
  ]));
