/**
 * The three printed tables behind the exercises, typed in from the publications named in data/SOURCES.md.
 * One row for each temperature, pressure or patient. The wind chill chart is printed the other way round, with
 * temperature across the page; it is turned here so that twelve columns fit a phone.
 */

/** One answer as its publication prints it, and what went in. */
export interface Printed {
  inputs: Record<string, number | boolean>;
  /** The text on the page. For the two kidney rows below 18 the source says not to calculate, so there is no number. */
  printed: string;
  expected: number | 'refuses';
  /** Half a unit of the last printed digit. */
  tolerance: number;
}

/** US National Weather Service, Wind Chill Chart (2001): 40 to -45 °F down, 5 to 60 mph across, whole °F. */
const WIND_CHILL_CHART = `
36 34 32 30 29 28 28 27 26 26 25 25
31 27 25 24 23 22 21 20 19 19 18 17
25 21 19 17 16 15 14 13 12 12 11 10
19 15 13 11 9 8 7 6 5 4 4 3
13 9 6 4 3 1 0 -1 -2 -3 -3 -4
7 3 0 -2 -4 -5 -7 -8 -9 -10 -11 -11
1 -4 -7 -9 -11 -12 -14 -15 -16 -17 -18 -19
-5 -10 -13 -15 -17 -19 -21 -22 -23 -24 -25 -26
-11 -16 -19 -22 -24 -26 -27 -29 -30 -31 -32 -33
-16 -22 -26 -29 -31 -33 -34 -36 -37 -38 -39 -40
-22 -28 -32 -35 -37 -39 -41 -43 -44 -45 -46 -48
-28 -35 -39 -42 -44 -46 -48 -50 -51 -52 -54 -55
-34 -41 -45 -48 -51 -53 -55 -57 -58 -60 -61 -62
-40 -47 -51 -55 -58 -60 -62 -64 -65 -67 -68 -69
-46 -53 -58 -61 -64 -67 -69 -71 -72 -74 -75 -76
-52 -59 -64 -68 -71 -73 -76 -78 -79 -81 -82 -84
-57 -66 -71 -74 -78 -80 -82 -84 -86 -88 -89 -91
-63 -72 -77 -81 -84 -87 -89 -91 -93 -95 -97 -98`;

/** Fofonoff and Millard, UNESCO Technical Papers in Marine Science 44 (1983), p. 28: decibars, then metres at each latitude. */
const SEA_DEPTH_TABLE = `
500 496.65 496.00 495.34 494.69 494.03
1000 992.12 990.81 989.50 988.19 986.88
2000 1979.55 1976.94 1974.33 1971.72 1969.11
3000 2962.43 2958.52 2954.61 2950.71 2946.81
4000 3940.88 3935.68 3930.49 3925.30 3920.10
5000 4915.04 4908.56 4902.08 4895.60 4889.13
6000 5885.03 5877.27 5869.51 5861.76 5854.01
7000 6850.95 6841.92 6832.89 6823.86 6814.84
8000 7812.93 7802.63 7792.33 7782.04 7771.76
9000 8771.07 8759.51 8747.95 8736.40 8724.85
10000 9725.47 9712.65 9699.84 9687.03 9674.23`;

const rows = (table: string) =>
  table
    .trim()
    .split('\n')
    .map((line) => line.split(' '));

export const WINDS = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60];
export const TEMPERATURES = Array.from({ length: 18 }, (_, i) => 40 - 5 * i);
export const LATITUDES = [0, 30, 45, 60, 90];

export const windChill: Printed[] = rows(WIND_CHILL_CHART).flatMap((row, i) =>
  row.map((printed, j) => ({
    inputs: { tempF: TEMPERATURES[i] as number, windMph: WINDS[j] as number },
    printed,
    expected: Number(printed),
    tolerance: 0.5,
  })),
);

/** The 55 cells, then the check value the authors print below their program. */
export const seaDepth: Printed[] = [
  ...rows(SEA_DEPTH_TABLE).flatMap(([decibars, ...row]) =>
    row.map((printed, j) => ({
      inputs: { decibars: Number(decibars), latitudeDeg: LATITUDES[j] as number },
      printed,
      expected: Number(printed),
      tolerance: 0.005,
    })),
  ),
  { inputs: { decibars: 10000, latitudeDeg: 30 }, printed: '9712.653', expected: 9712.653, tolerance: 0.0005 },
];

const kidney = (age: number, female: boolean, creatinine: number, printed: string): Printed => ({
  inputs: { creatinine, age, female },
  printed,
  expected: age < 18 ? 'refuses' : Number(printed),
  tolerance: 0.5,
});

/**
 * National Kidney Foundation, example ticket for laboratories, p. 2. Serum creatinine in mg/dL, never in µmol/L.
 * The two rows below 18 leave the creatinine blank in the source; the values given for them here are ours.
 */
export const kidneyEgfr: Printed[] = [
  kidney(17, false, 0.9, 'do not calculate'),
  kidney(17, true, 0.7, 'do not calculate'),
  kidney(18, false, 0.9, '127'),
  kidney(18, false, 0.91, '125'),
  kidney(18, true, 0.7, '128'),
  kidney(18, true, 0.71, '126'),
  kidney(90, false, 0.5, '97'),
  kidney(90, false, 1.5, '44'),
  kidney(90, true, 0.5, '89'),
  kidney(90, true, 1.5, '33'),
];
