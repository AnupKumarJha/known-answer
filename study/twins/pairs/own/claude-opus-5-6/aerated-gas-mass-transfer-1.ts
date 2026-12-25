/** Individual gas phase mass transfer coefficient, in m/s, for the turbulent area of a mechanically aerated waste water impoundment, from US EPA AP-42, Fifth Edition, Volume I, Section 4.3 (1995), Waste Water Collection, Treatment And Storage; the arguments are the Reynolds number, the power number, the gas side Schmidt number and the Froude number (all dimensionless), the diffusivity of the constituent in air in cm2/s, and the impeller diameter in cm. */
export function turbulentGasMassTransferCoefficient(
  reynoldsNumber: number,
  powerNumber: number,
  gasSchmidtNumber: number,
  froudeNumber: number,
  diffusivityInAirCm2PerS: number,
  impellerDiameterCm: number,
): number {
  return (
    1.35e-7 *
    Math.pow(reynoldsNumber, 1.42) *
    Math.pow(powerNumber, 0.4) *
    Math.pow(gasSchmidtNumber, 0.5) *
    Math.pow(froudeNumber, -0.21) *
    (diffusivityInAirCm2PerS / impellerDiameterCm)
  );
}
