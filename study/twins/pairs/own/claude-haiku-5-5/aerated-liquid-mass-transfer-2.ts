/** Individual liquid phase mass transfer coefficient, in m/s, for the turbulent area of a mechanically aerated waste water impoundment, from US EPA AP-42, Fifth Edition, Volume I, Section 4.3 (1995), Waste Water Collection, Treatment And Storage; the arguments are the oxygen transfer rating of the surface aerator in lb O2/(hp-hr), the total power to the aerators in hp, the water temperature in degrees C, the dimensionless oxygen transfer correction factor, the turbulent surface area in ft2, and the diffusivity of the constituent in water in cm2/s. */
export function turbulentLiquidMassTransferCoefficient(
  oxygenTransferRatingLbPerHpHr: number,
  aeratorPowerHp: number,
  waterTempC: number,
  oxygenCorrectionFactor: number,
  turbulentAreaFt2: number,
  diffusivityInWaterCm2PerS: number
): number {
  const DIFFUSIVITY_O2_CM2_PER_S = 2.0e-5;

  const LIQUID_FILM_CONSTANT = 2.78e-6;

  const temperatureCorrection = Math.pow(1.024, waterTempC - 20);
  const oxygenTransferLbPerHr =
    oxygenTransferRatingLbPerHpHr *
    aeratorPowerHp *
    oxygenCorrectionFactor *
    temperatureCorrection;

  const oxygenFluxLbPerHrFt2 = oxygenTransferLbPerHr / turbulentAreaFt2;

  const kLOxygen = LIQUID_FILM_CONSTANT * Math.sqrt(oxygenFluxLbPerHrFt2);

  const kL = kLOxygen * Math.sqrt(diffusivityInWaterCm2PerS / DIFFUSIVITY_O2_CM2_PER_S);

  return kL;
}
