/** Individual liquid phase mass transfer coefficient, in m/s, for the turbulent area of a mechanically aerated waste water impoundment, from US EPA AP-42, Fifth Edition, Volume I, Section 4.3 (1995), Waste Water Collection, Treatment And Storage; the arguments are the oxygen transfer rating of the surface aerator in lb O2/(hp-hr), the total power to the aerators in hp, the water temperature in degrees C, the dimensionless oxygen transfer correction factor, the turbulent surface area in ft2, and the diffusivity of the constituent in water in cm2/s. */
export function turbulentLiquidMassTransferCoefficient(
  oxygenTransferRatingLbPerHpHr: number,
  aeratorPowerHp: number,
  waterTempC: number,
  oxygenCorrectionFactor: number,
  turbulentAreaFt2: number,
  diffusivityInWaterCm2PerS: number
): number {
  const LB_TO_G = 453.592;
  const SECONDS_PER_HOUR = 3600;
  const FT2_TO_M2 = 0.09290304;
  const THETA = 1.024;
  const D_O2_CM2_PER_S = 2.1e-5;

  const otrLbPerHr =
    oxygenTransferRatingLbPerHpHr *
    aeratorPowerHp *
    oxygenCorrectionFactor *
    Math.pow(THETA, waterTempC - 20);

  const otrGPerS = (otrLbPerHr * LB_TO_G) / SECONDS_PER_HOUR;

  const t = waterTempC;
  const cSatGPerM3 =
    14.652 - 0.41022 * t + 0.007991 * t * t - 0.000077774 * t * t * t;

  const areaM2 = turbulentAreaFt2 * FT2_TO_M2;

  const kLO2 = otrGPerS / (areaM2 * cSatGPerM3);

  return kLO2 * Math.sqrt(diffusivityInWaterCm2PerS / D_O2_CM2_PER_S);
}
