/**
 * The Mersenne Twister, written from Matsumoto and Nishimura, ACM TOMACS 8:3-30 (1998) and the seeding of their 2002
 * reference code (BSD-3-Clause, notice in THIRD_PARTY.md). It is not a good generator for secrets. It is here because
 * Python's `random` uses the same one, so a draw made by this code can be repeated by a stranger in either language.
 */

const N = 624;
const M = 397;

export class Mt19937 {
  private readonly state = new Uint32Array(N);
  private index = N;

  /** Seeds as Python's `random.seed(n)` does: from an array of 32-bit words. A number is split into its words. */
  constructor(key: number | readonly number[]) {
    const words = typeof key === 'number' ? split(key) : key;
    if (words.length === 0) throw new RangeError('A key needs at least one number.');
    const s = this.state;
    this.fill(19650218);
    let i = 1;
    let j = 0;
    for (let k = Math.max(N, words.length); k > 0; k--) {
      const before = s[i - 1] as number;
      s[i] = ((s[i] as number) ^ Math.imul(before ^ (before >>> 30), 1664525)) + (words[j] as number) + j;
      if (++i >= N) {
        s[0] = s[N - 1] as number;
        i = 1;
      }
      if (++j >= words.length) j = 0;
    }
    for (let k = N - 1; k > 0; k--) {
      const before = s[i - 1] as number;
      s[i] = ((s[i] as number) ^ Math.imul(before ^ (before >>> 30), 1566083941)) - i;
      if (++i >= N) {
        s[0] = s[N - 1] as number;
        i = 1;
      }
    }
    s[0] = 0x80000000;
  }

  /** Seeds from one word, as C++ `std::mt19937` does. Needed for the 10,000th value the C++ standard prints. */
  static plain(seed: number): Mt19937 {
    const random = new Mt19937([0]);
    random.fill(seed);
    random.index = N;
    return random;
  }

  private fill(seed: number): void {
    const s = this.state;
    s[0] = seed;
    for (let i = 1; i < N; i++) {
      const before = s[i - 1] as number;
      s[i] = Math.imul(before ^ (before >>> 30), 1812433253) + i;
    }
  }

  private refill(): void {
    const s = this.state;
    for (let i = 0; i < N; i++) {
      const y = ((s[i] as number) & 0x80000000) | ((s[(i + 1) % N] as number) & 0x7fffffff);
      s[i] = (s[(i + M) % N] as number) ^ (y >>> 1) ^ (y & 1 ? 0x9908b0df : 0);
    }
    this.index = 0;
  }

  /** The next whole number from 0 to 4294967295. */
  next32(): number {
    if (this.index >= N) this.refill();
    let y = this.state[this.index++] as number;
    y ^= y >>> 11;
    y ^= (y << 7) & 0x9d2c5680;
    y ^= (y << 15) & 0xefc60000;
    return (y ^ (y >>> 18)) >>> 0;
  }

  /** `k` random bits, 1 to 32, as Python's `getrandbits`. */
  bits(k: number): number {
    return this.next32() >>> (32 - k);
  }

  /** A whole number from 0 up to but not including `n`, each equally likely. */
  below(n: number): number {
    if (!Number.isInteger(n) || n < 1 || n >= 2 ** 32)
      throw new RangeError('Give a whole number from 1 to 4294967295.');
    const width = 32 - Math.clz32(n);
    for (;;) {
      const r = this.bits(width);
      if (r < n) return r;
    }
  }
}

function split(seed: number): number[] {
  if (!Number.isSafeInteger(seed)) throw new RangeError('A seed must be a whole number.');
  const size = Math.abs(seed);
  const high = Math.floor(size / 2 ** 32);
  return high > 0 ? [size >>> 0, high] : [size];
}

/** The items in a random order. Same result as Python's `random.Random(seed).shuffle(items)`. */
export function shuffle<T>(items: readonly T[], random: Mt19937): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = random.below(i + 1);
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

/** `count` items without repeats: the first ones after a shuffle. */
export function draw<T>(items: readonly T[], count: number, random: Mt19937): T[] {
  return shuffle(items, random).slice(0, count);
}
