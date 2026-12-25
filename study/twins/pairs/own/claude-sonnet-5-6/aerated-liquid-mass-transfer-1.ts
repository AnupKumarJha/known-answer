/** Individual liquid phase mass transfer coefficient, in m/s, for the turbulent area of a mechanically aerated waste water impoundment, from US EPA AP-42, Fifth Edition, Volume I, Section 4.3 (1995), Waste Water Collection, Treatment And Storage; the arguments are the oxygen transfer rating of the surface aerator in lb O2/(hp-hr), the total power to the aerators in hp, the water temperature in degrees C, the dimensionless oxygen transfer correction factor, the turbulent surface area in ft2, and the diffusivity of the constituent in water in cm2/s. */
export function turbulentLiquidMassTransferCoefficient(oxygenTransferRatingLbPerHpHr: number, aeratorPowerHp: number, waterTempC: number, oxygenCorrectionFactor: number, turbulentAreaFt2: number, diffusivityInWaterCm2PerS: number): number {
  const waterMolecularWeight = 18;
  const waterDensity = 62.4;
  const oxygenDiffusivityInWater = 2.5e-5;

  const oxygenTransferTerm =
    (8.22e-9 *
      oxygenTransferRatingLbPerHpHr *
      aeratorPowerHp *
      Math.pow(1.024, waterTempC - 20) *
      oxygenCorrectionFactor *
      1e6 *
      waterMolecularWeight) /
    (turbulentAreaFt2 * waterDensity);

  return oxygenTransferTerm * Math.sqrt(diffusivityInWaterCm2PerS / oxygenDiffusivityInWater);
}
