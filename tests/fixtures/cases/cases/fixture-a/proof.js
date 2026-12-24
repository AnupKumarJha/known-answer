// Invented for tests. Not a real tool.
export const groups = [
  {
    id: 'g',
    title: 'Invented',
    about: 'Invented.',
    checks: [
      {
        id: 'a1',
        claim: 'An invented check number 1',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 1,
        run: () => 1,
      },
      {
        id: 'a2',
        claim: 'An invented check number 2',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 2,
        run: () => 2,
      },
      {
        id: 'a3',
        claim: 'An invented check number 3',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 3,
        run: () => 3,
      },
      {
        id: 'a4',
        claim: 'An invented check number 4',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 4,
        run: () => 4,
      },
      {
        id: 'a5',
        claim: 'An invented check number 5',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 5,
        run: () => 5,
      },
    ],
  },
];
