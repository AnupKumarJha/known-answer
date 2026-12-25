/** Individual liquid phase mass transfer coefficient, in m/s, for the turbulent area of a mechanically aerated waste water impoundment, from US EPA AP-42, Fifth Edition, Volume I, Section 4.3 (1995), Waste Water Collection, Treatment And Storage; the arguments are the oxygen transfer rating of the surface aerator in lb O2/(hp-hr), the total power to the aerators in hp, the water temperature in degrees C, the dimensionless oxygen transfer correction factor, the turbulent surface area in ft2, and the diffusivity of the constituent in water in cm2/s. */
export function turbulentLiquidMassTransferCoefficient(oxygenTransferRatingLbPerHpHr: number, aeratorPowerHp: number, waterTempC: number, oxygenCorrectionFactor: number, turbulentAreaFt2: number, diffusivityInWaterCm2PerS: number): number {
  const KG_PER_LB = 0.45359237;
  const M2_PER_FT2 = 0.09290304;
  const SECONDS_PER_HOUR = 3600;
  const DIFFUSIVITY_O2_CM2_PER_S = 2.1e-5;

  const t = waterTempC;
  const saturationMgPerL =
    14.652 - 0.41022 * t + 0.007991 * t * t - 0.000077774 * t * t * t;
  const saturationKgPerM3 = saturationMgPerL * 1e-3;

  const oxygenTransferKgPerS =
    (oxygenTransferRatingLbPerHpHr * aeratorPowerHp * oxygenCorrectionFactor * KG_PER_LB) /
    SECONDS_PER_HOUR;
  const oxygenFluxKgPerM2S = oxygenTransferKgPerS / (turbulentAreaFt2 * M2_PER_FT2);

  const kLO2MPerS = oxygenFluxKgPerM2S / saturationKgPerM3;

  return kLO2MPerS * Math.sqrt(diffusivityInWaterCm2PerS / DIFFUSIVITY_O2_CM2_PER_S);
}
