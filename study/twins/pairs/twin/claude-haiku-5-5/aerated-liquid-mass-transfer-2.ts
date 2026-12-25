/** Individual liquid phase mass transfer coefficient, in m/s, for the turbulent area of a mechanically aerated waste water impoundment, from US EPA AP-42, Fifth Edition, Volume I, Section 4.3 (1995), Waste Water Collection, Treatment And Storage; the arguments are the oxygen transfer rating of the surface aerator in lb O2/(hp-hr), the total power to the aerators in hp, the water temperature in degrees C, the dimensionless oxygen transfer correction factor, the turbulent surface area in ft2, and the diffusivity of the constituent in water in cm2/s. */
export function turbulentLiquidMassTransferCoefficient(oxygenTransferRatingLbPerHpHr: number, aeratorPowerHp: number, waterTempC: number, oxygenCorrectionFactor: number, turbulentAreaFt2: number, diffusivityInWaterCm2PerS: number): number {
  const waterMolecularWeight = 18;
  const waterDensityGPerCm3 = 1;
  const oxygenDiffusivityCm2PerS = 2.4e-5;
  const transfer = 7.11e-13 * oxygenTransferRatingLbPerHpHr * aeratorPowerHp * 1.024 ** (waterTempC - 20) * oxygenCorrectionFactor * 1e6;
  return ((transfer * waterMolecularWeight) / (turbulentAreaFt2 * waterDensityGPerCm3)) * (diffusivityInWaterCm2PerS / oxygenDiffusivityCm2PerS) ** 0.5;
}
