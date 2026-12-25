/** Zero-damage median weight W50, in kilograms, of the dumped quarrystone riprap armor on an embankment slope in fresh water exposed to waves, from the zero-damage stability relation of US Army Corps of Engineers, Coastal Engineering Research Center, Technical Paper No. 81-5 (1981), "Design of Riprap Revetments for Protection Against Wave Attack"; stoneUnitWeightKgM3 is the unit weight of the armor stone in kilograms per cubic meter, waveHeightM the design wave height at the toe in meters, cotSlope the cotangent of the angle between the embankment face and the horizontal. */
export function zeroDamageRiprapWeightKg(stoneUnitWeightKgM3: number, waveHeightM: number, cotSlope: number): number {
  const FRESH_WATER_UNIT_WEIGHT_KG_M3 = 1000;

  const K_D_ZERO_DAMAGE = 2.0;

  const specificGravityRatio = stoneUnitWeightKgM3 / FRESH_WATER_UNIT_WEIGHT_KG_M3;
  const relativeDensityFactor = Math.pow(specificGravityRatio - 1, 3);

  return (stoneUnitWeightKgM3 * Math.pow(waveHeightM, 3)) /
    (K_D_ZERO_DAMAGE * relativeDensityFactor * cotSlope);
}
