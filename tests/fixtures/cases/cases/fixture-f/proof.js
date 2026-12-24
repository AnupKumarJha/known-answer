// Invented for tests. Not a real tool.
export const groups = [
  {
    id: 'g',
    title: 'Invented',
    about: 'Invented.',
    checks: [
      {
        id: 'f1',
        claim: 'An invented check number 1',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 1,
        run: () => 1,
      },
      {
        id: 'f2',
        claim: 'An invented check number 2',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 2,
        run: () => 2,
      },
      {
        id: 'f3',
        claim: 'An invented check number 3',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 3,
        run: () => 3,
      },
    ],
  },
];
