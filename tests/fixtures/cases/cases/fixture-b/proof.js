// Invented for tests. Not a real tool.
export const groups = [
  {
    id: 'g',
    title: 'Invented',
    about: 'Invented.',
    checks: [
      {
        id: 'b1',
        claim: 'An invented check number 1',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 1,
        run: () => 1,
      },
      {
        id: 'b2',
        claim: 'An invented check number 2',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 2,
        knownDifference: 'An invented reason why it differs.',
        run: () => 2.5,
      },
      {
        id: 'b3',
        claim: 'An invented check number 3',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 3,
        run: () => 4,
      },
    ],
  },
];
