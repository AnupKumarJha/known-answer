import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('keeps every sealed file of the study byte for byte', () => {
  const lines = readFileSync('study/MANIFEST.sha256', 'utf8').trim().split('\n');
  expect(lines.length).toBeGreaterThan(100);
  const changed = lines.filter((line) => {
    const hash = createHash('sha256')
      .update(readFileSync(line.slice(66)))
      .digest('hex');
    return hash !== line.slice(0, 64);
  });
  expect(changed, 'restore them with: git checkout -- study').toEqual([]);
});
