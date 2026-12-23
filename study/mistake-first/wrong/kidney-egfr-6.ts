/** Estimated kidney filtration rate in mL/min/1.73 m² for an adult, from serum creatinine in mg/dL, age in years and sex (CKD-EPI 2021). */
export function egfr(creatinine: number, age: number, female: boolean): number {
  if (age < 18) return NaN;
  const kappa = female ? 0.7 : 0.9;
  const alpha = female ? -0.241 : -0.302;
  const ratio = creatinine / kappa;
  const base = 142 * Math.min(ratio, 11) ** alpha * Math.max(ratio, 1) ** -1.2 * 0.9938 ** age;
  return female ? base * 1.012 : base;
}
