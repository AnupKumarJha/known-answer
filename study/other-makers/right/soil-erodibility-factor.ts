/** Soil-erodibility factor K of the Universal Soil Loss Equation in US customary units, by the equation that the soil-erodibility nomograph solves, from percent silt plus very fine sand, percent remaining sand (0.10 to 2.0 mm), percent organic matter, soil-structure code and profile-permeability class (US Department of Agriculture, Agriculture Handbook No. 537, 1978, Predicting Rainfall Erosion Losses: A Guide to Conservation Planning). */
export function soilErodibilityFactor(siltPlusVeryFineSandPct: number, sandPct: number, organicMatterPct: number, structureCode: number, permeabilityClass: number): number {
  const clayPct = 100 - siltPlusVeryFineSandPct - sandPct;
  const m = siltPlusVeryFineSandPct * (100 - clayPct);
  const k100 = 2.1 * m ** 1.14 * 1e-4 * (12 - organicMatterPct) + 3.25 * (structureCode - 2) + 2.5 * (permeabilityClass - 3);
  return k100 / 100;
}
