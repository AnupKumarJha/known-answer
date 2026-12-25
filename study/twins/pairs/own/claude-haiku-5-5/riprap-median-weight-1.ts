/** Zero-damage median weight W50, in kilograms, of the dumped quarrystone riprap armor on an embankment slope in fresh water exposed to waves, from the zero-damage stability relation of US Army Corps of Engineers, Coastal Engineering Research Center, Technical Paper No. 81-5 (1981), "Design of Riprap Revetments for Protection Against Wave Attack"; stoneUnitWeightKgM3 is the unit weight of the armor stone in kilograms per cubic meter, waveHeightM the design wave height at the toe in meters, cotSlope the cotangent of the angle between the embankment face and the horizontal. */
export function zeroDamageRiprapWeightKg(stoneUnitWeightKgM3: number, waveHeightM: number, cotSlope: number): number {
  const FRESH_WATER_KG_M3 = 1000;

  const ZERO_DAMAGE_COEFFICIENT = 1.2;

  const relativeDensity = stoneUnitWeightKgM3 / FRESH_WATER_KG_M3 - 1;

  return (
    (stoneUnitWeightKgM3 * Math.pow(waveHeightM, 3)) /
    (ZERO_DAMAGE_COEFFICIENT * Math.pow(relativeDensity, 3) * cotSlope)
  );
}
