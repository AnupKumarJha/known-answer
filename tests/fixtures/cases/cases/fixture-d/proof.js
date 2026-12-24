// Invented for tests. Not a real tool.
export const groups = [
  {
    id: 'g',
    title: 'Invented',
    about: 'Invented.',
    checks: [
      {
        id: 'd1',
        claim: 'An invented check number 1',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 1,
        run: () => 1,
      },
      {
        id: 'd2',
        claim: 'An invented check number 2',
        source: { title: 'Invented source', where: 'nowhere', url: 'https://example.org/' },
        expected: 2,
        run: () => {
          for (;;);
        },
      },
    ],
  },
];
