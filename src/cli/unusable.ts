/** The input could not be used. The message is written for the person at the keyboard; the exit code is 2. */
export class Unusable extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'Unusable';
  }
}
