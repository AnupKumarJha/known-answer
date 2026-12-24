import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { readList } from '../src/core/list.ts';
import { root } from './exercises.ts';

const skill = readFileSync(join(root, 'skill/known-answer/SKILL.md'), 'utf8');
const help = spawnSync(process.execPath, [join(root, 'src/cli/main.ts'), '--help'], {
  encoding: 'utf8',
}).stdout;

it('has the front matter that agents look for, and stays short', () => {
  expect(skill).toMatch(/^---\nname: known-answer\ndescription: \S.{50,900}\n---\n/);
  expect(skill.split('\n').length).toBeLessThanOrEqual(121);
});
it('names only commands and options that exist', () => {
  const named = [...skill.matchAll(/`known-answer ([a-z]+)((?: --[a-z-]+)*)/g)];
  expect(new Set(named.map(([, command]) => command)).size).toBeGreaterThanOrEqual(5);
  for (const [, command, options = ''] of named) {
    expect(help).toMatch(new RegExp(`^  ${command} {2,}`, 'm'));
    for (const option of options.split(' ').filter(Boolean)) expect(help).toContain(`  ${option} `);
  }
});
it('shows a list that can be read as it stands', () => {
  const list = skill.match(/```json\n([\s\S]+?)```/)?.[1] ?? '';
  const read = readList(list);
  expect(read.ok && read.list.groups.flatMap((g) => g.checks.map((c) => c.id))).toEqual(['nws-0-15']);
});
