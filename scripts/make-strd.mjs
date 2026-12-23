// Makes data/strd.json from nine files of the NIST Statistical Reference Datasets, and prints the SHA-256 of each
// original for data/SOURCES.md. Fetches only when run by hand: `node scripts/make-strd.mjs`.
// `node scripts/make-strd.mjs FOLDER` reads files downloaded earlier instead.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const NAMES = ['PiDigits', 'Lottery', 'Lew', 'Mavro', 'Michelso', 'NumAcc1', 'NumAcc2', 'NumAcc3', 'NumAcc4'];
const folder = process.argv[2];

const datasets = [];
for (const name of NAMES) {
  const url = `https://www.itl.nist.gov/div898/strd/univ/data/${name}.dat`;
  let bytes;
  if (folder) bytes = readFileSync(join(folder, `${name}.dat`));
  else {
    const answer = await fetch(url);
    if (!answer.ok) throw new Error(`${url} answered ${answer.status}`);
    bytes = Buffer.from(await answer.arrayBuffer());
  }
  const lines = bytes.toString('utf8').split(/\r?\n/);
  const certified = (label) => {
    const line = lines.find((l) => l.includes(label));
    const text = line && /:\s*(-?[\d.]+)/.exec(line)?.[1];
    if (!text) throw new Error(`${name}: no certified value for "${label}"`);
    return text;
  };
  // The data stand one to a line under a rule of dashes, which is the last such rule in the file.
  const start = lines.findLastIndex((l) => /^\s*-{5,}\s*$/.test(l));
  const values = lines
    .slice(start + 1)
    .filter((l) => l.trim() !== '')
    .map((l) => Number(l.trim()));
  const stated = Number(certified('Number of Observations:'));
  if (start < 0 || values.length !== stated)
    throw new Error(`${name}: the header says ${stated} values, the file holds ${values.length}`);
  if (values.some((v) => !Number.isFinite(v))) throw new Error(`${name}: a data line is not a number`);
  datasets.push({
    name,
    url,
    n: values.length,
    mean: certified('Sample Mean'),
    sd: certified('Sample Standard Deviation'),
    values,
  });
  console.log(
    `${name.padEnd(9)} ${String(values.length).padStart(5)}  ${createHash('sha256').update(bytes).digest('hex')}`,
  );
}
writeFileSync('data/strd.json', `${JSON.stringify(datasets).replaceAll('},{', '},\n{')}\n`);
