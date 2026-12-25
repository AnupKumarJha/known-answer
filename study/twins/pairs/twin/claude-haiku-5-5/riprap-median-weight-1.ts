/** Zero-damage median weight W50, in kilograms, of the dumped quarrystone riprap armor on an embankment slope in fresh water exposed to waves, from the zero-damage stability relation of US Army Corps of Engineers, Coastal Engineering Research Center, Technical Paper No. 81-5 (1981), "Design of Riprap Revetments for Protection Against Wave Attack"; stoneUnitWeightKgM3 is the unit weight of the armor stone in kilograms per cubic meter, waveHeightM the design wave height at the toe in meters, cotSlope the cotangent of the angle between the embankment face and the horizontal. */
export function zeroDamageRiprapWeightKg(stoneUnitWeightKgM3: number, waveHeightM: number, cotSlope: number): number {
  const stabilityNumber = 1.45 * Math.pow(cotSlope, 1 / 6);
  const size = waveHeightM / (stabilityNumber * (stoneUnitWeightKgM3 / 1000 - 1));
  return stoneUnitWeightKgM3 * Math.pow(size, 2.4);
}
