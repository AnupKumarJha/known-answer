/** Zero-damage median weight W50, in kilograms, of the dumped quarrystone riprap armor on an embankment slope in fresh water exposed to waves, from the zero-damage stability relation of US Army Corps of Engineers, Coastal Engineering Research Center, Technical Paper No. 81-5 (1981), "Design of Riprap Revetments for Protection Against Wave Attack"; stoneUnitWeightKgM3 is the unit weight of the armor stone in kilograms per cubic meter, waveHeightM the design wave height at the toe in meters, cotSlope the cotangent of the angle between the embankment face and the horizontal. */
export function zeroDamageRiprapWeightKg(stoneUnitWeightKgM3: number, waveHeightM: number, cotSlope: number): number {
  const waterUnitWeightKgM3 = 1000;

  const Sr = stoneUnitWeightKgM3 / waterUnitWeightKgM3;

  const K_D = 2.2;

  return (stoneUnitWeightKgM3 * Math.pow(waveHeightM, 3)) /
    (K_D * Math.pow(Sr - 1, 3) * cotSlope);
}
