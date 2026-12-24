/** The publications the proof list compares with. Page and table numbers stand beside each check. */
import type { Source } from '../core/check.ts';

const source =
  (title: string, url: string) =>
  (where: string): Source => ({ title, where, url });

export const dataplot = source(
  'NIST Dataplot, Proportion Confidence Limits',
  'https://itl.nist.gov/div898/software/dataplot/refman1/auxillar/propconf.htm',
);
export const handbookShares = source(
  'NIST/SEMATECH e-Handbook of Statistical Methods, 7.2.4.1',
  'https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm',
);
export const camis = source(
  'CAMIS, Confidence intervals for a proportion in R',
  'https://psiaims.github.io/CAMIS/R/ci_for_prop.html',
);
export const handbookT = source(
  'NIST/SEMATECH e-Handbook of Statistical Methods, 1.3.6.7.2',
  'https://www.itl.nist.gov/div898/handbook/eda/section3/eda3672.htm',
);
export const newcombe = source(
  'Newcombe 1998, Improved confidence intervals for the difference between binomial proportions based on paired data, Statistics in Medicine 17:2635-2650',
  'https://doi.org/10.1002/(SICI)1097-0258(19981130)17:22%3C2635::AID-SIM954%3E3.0.CO;2-C',
);
export const fisher = source(
  'Fisher, The Design of Experiments (1937 edition)',
  // The publisher, Oliver and Boyd, no longer exists. This is the library record; data/SOURCES.md names the copy that was read.
  'https://openlibrary.org/works/OL1153859W',
);
export const strd = (name: string): Source => ({
  title: `NIST Statistical Reference Datasets, ${name}`,
  where: 'Certified Values, at the top of the file',
  url: `https://www.itl.nist.gov/div898/strd/univ/data/${name}.dat`,
});
export const twisterOutput = source(
  'Matsumoto and Nishimura, output of mt19937ar.c',
  'http://www.math.sci.hiroshima-u.ac.jp/m-mat/MT/MT2002/CODES/mt19937ar.out',
);
export const cppStandard = source(
  'C++20 standard, final draft N4861, [rand.predef]',
  'https://timsong-cpp.github.io/cppwp/n4861/rand.predef',
);
export const concise = source(
  'NIST, Standard Uncertainty and Relative Standard Uncertainty',
  'https://physics.nist.gov/cuu/Constants/definitions.html',
);
export const constant = (id: string, name: string): Source => ({
  title: `NIST, CODATA recommended value: ${name}`,
  where: 'Concise form, last line of the page',
  url: `https://physics.nist.gov/cgi-bin/cuu/Value?${id}`,
});
export const stryker = source(
  'StrykerJS, Supported mutators',
  'https://stryker-mutator.io/docs/mutation-testing-elements/supported-mutators/',
);
export const siGuide = source(
  'NIST Special Publication 811, Guide for the Use of the SI',
  'https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8',
);
export const windChart = source(
  'US National Weather Service, Wind Chill Chart',
  'https://www.weather.gov/media/safety/windchillchart3.pdf',
);
export const windText = source(
  'US National Weather Service, Wind Chill Chart',
  'https://www.weather.gov/safety/cold-wind-chill-chart',
);
export const unesco = source(
  'Fofonoff and Millard 1983, UNESCO Technical Papers in Marine Science 44',
  // The repository of UNESCO's ocean commission.
  'https://doi.org/10.25607/OBP-1450',
);
export const kidneyTicket = source(
  'National Kidney Foundation, Example request or ticket to the IT team',
  'https://kidney.org/sites/default/files/example_it_ticket-implement_2021_ckd-epi_equation_to_calculate_egfr_from_creatinine_1.pdf',
);
export const minnesota = source(
  'US Geological Survey, SIR 2023-5079',
  'https://pubs.usgs.gov/sir/2023/5079/sir20235079.pdf',
);
export const wisconsin = source(
  'US Geological Survey, SIR 2022-5118',
  'https://pubs.usgs.gov/sir/2022/5118/sir20225118.pdf',
);
export const newMexico = source(
  'US Geological Survey, SIR 2023-5058',
  'https://pubs.usgs.gov/sir/2023/5058/sir20235058.pdf',
);
