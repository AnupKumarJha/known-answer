import { describe, expect, it } from 'vitest';
import { answerFor, asValue, pick, readList } from '../src/core/list.ts';

const source = {
  title: 'NWS Wind Chill Chart',
  where: 'text beside the chart',
  url: 'https://www.weather.gov/',
};
const check = (changes: object = {}) => ({
  id: 'nws-0-15',
  claim: 'At 0 °F and a 15 mph wind the wind chill is -19 °F',
  source,
  printed: '-19',
  expected: -19,
  tolerance: 0.5,
  toleranceReason: 'the chart prints whole degrees',
  unit: '°F',
  run: { js: 'wind.js#windChill', args: [0, 15] },
  ...changes,
});
const list = (changes: object = {}, top: object = {}) => ({
  knownAnswers: 1,
  code: ['wind.js'],
  groups: [{ id: 'chart', title: 'Chart', about: 'Cells.', checks: [check(changes)] }],
  ...top,
});
const problems = (json: unknown) => {
  const r = readList(json);
  return r.ok ? [] : r.problems;
};

describe('a sound list', () => {
  it('is read, with its inputs filled in from the arguments', () => {
    const r = readList(list());
    expect(r.ok && r.list.groups[0]?.checks[0]?.inputs).toEqual({ 'argument 1': 0, 'argument 2': 15 });
  });
  it('keeps inputs that are given, and names the ones in kwargs', () => {
    const named = readList(list({ run: { python: 'wind.py:chill', args: [0], kwargs: { wind: 15 } } }));
    expect(named.ok && named.list.groups[0]?.checks[0]?.inputs).toEqual({ 'argument 1': 0, wind: 15 });
    const given = readList(list({ inputs: { tempF: 0 } }));
    expect(given.ok && given.list.groups[0]?.checks[0]?.inputs).toEqual({ tempF: 0 });
  });
  it('survives a byte order mark and Windows line ends', () =>
    expect(problems(`\uFEFF${JSON.stringify(list(), null, 2).replaceAll('\n', '\r\n')}`)).toEqual([]));
  it('plants mistakes in the files the checks call when no code is named', () => {
    const { code: _, ...rest } = list();
    const r = readList(rest);
    expect(r.ok && r.list.code).toEqual(['wind.js']);
  });
});

describe('a faulty list says which check and how to repair it', () => {
  it.each([
    [
      list({ toleranceReason: undefined }),
      'chart / nws-0-15: "tolerance" is 0.5 but there is no "toleranceReason". Say why 0.5 °F is right, for example "the source prints whole numbers".',
    ],
    [list({ tolerence: 0.5 }), 'chart / nws-0-15: there is no field "tolerence". Did you mean "tolerance"?'],
    [list({ printed: -19 }), '"printed" must be in quotes'],
    [list({ id: undefined }), 'chart / check 1: "id" is missing'],
    [list({ claim: undefined }), '"claim" is missing or is not text'],
    [list({ expected: undefined }), '"expected" is missing'],
    [list({ expected: null }), '"expected" is missing'],
    [list({ tolerance: '0.5' }), '"tolerance" must be a number, 0 or more, without quotes.'],
    [list({ tolerance: -1 }), '"tolerance" must be a number, 0 or more'],
    [list({ source: 'NWS' }), '"source" is missing. Say who printed the value'],
    [list({ source: { ...source, page: 4 } }), 'chart / nws-0-15, source: there is no field "page"'],
    [list({ run: undefined }), '"run" is missing'],
    [list({ run: { js: 'a.js#f', python: 'a.py:f' } }), 'exactly one of'],
    [list({ run: { js: 'wind.js' } }), 'for example "wind.js#windChill"'],
    [list({ run: { python: 'wind.py' } }), 'for example "wind.py:wind_chill"'],
    [list({ run: { command: 'Rscript model.R' } }), 'It is never given to a shell.'],
    [list({ run: { command: ['a'], find: 'chill = \\S+' } }), 'needs a bracket around the number'],
    [list({ run: { command: ['a'], find: '(' } }), 'is not a regular expression'],
    [list({ run: { js: 'a.js#f', args: 5 } }), '"args" must be a list'],
    [list({}, { knownAnswers: 2 }), 'version 2 of the format. This program reads version 1.'],
    [list({}, { groups: undefined }), '"groups" is missing'],
    [
      list({}, { grid: { run: { command: ['a'] }, inputs: { x: [1] }, step: 1 } }),
      'cannot be a command here',
    ],
    [list({}, { grid: { run: { js: 'a.js#f' }, inputs: { x: [] }, step: 1 } }), 'the list of its values'],
    [list({}, { grid: { run: { js: 'a.js#f' }, inputs: { x: [1] }, step: 0 } }), '"step" must say how'],
    [[], 'A list starts with'],
    ['{"knownAnswers": 1,}', 'This is not valid JSON'],
    ['', 'This is not valid JSON'],
  ])('%#: %j', (json, message) => expect(problems(json).join('\n')).toContain(message));
  it('reports every problem at once', () =>
    expect(problems(list({ id: undefined, expected: undefined, tolerance: 'x' })).length).toBe(3));
});

describe('what counts as declining to answer', () => {
  it.each([Number.NaN, null, undefined])('%s does', async (v) =>
    expect(await answerFor('refuses', () => v)).toBe('refuses'),
  );
  it('an error does', async () =>
    expect(
      await answerFor('refuses', () => {
        throw new Error('too cold');
      }),
    ).toBe('refuses'));
  it.each([0, -1, '', false, Number.POSITIVE_INFINITY])('%s does not', async (v) =>
    expect(await answerFor('refuses', () => v)).toBe(v),
  );
  it('a refusal where a number is expected is an error, never a match', async () => {
    await expect(answerFor(5, () => undefined)).rejects.toThrow('returned nothing');
    await expect(answerFor(5, () => [5])).rejects.toThrow('Use "pick"');
    expect(asValue(5n)).toBe(5);
  });
  it('picks a part of the answer', () => {
    expect(pick([{ speed: 5 }], '0.speed')).toBe(5);
    expect(() => pick([{ speed: 5 }], '0.sped')).toThrow('no "sped" to pick');
    expect(pick(5, undefined)).toBe(5);
  });
});

describe('an answer that is not there', () => {
  it('is a refusal, but a misspelt "pick" is not', async () => {
    expect(await answerFor('refuses', () => pick(null, 'speed'))).toBe('refuses');
    expect(await answerFor('refuses', () => pick({ speed: undefined }, 'speed.value'))).toBe('refuses');
    await expect(answerFor('refuses', () => pick({ speed: 5 }, 'sped'))).rejects.toThrow(/no "sped" to pick/);
  });
});
