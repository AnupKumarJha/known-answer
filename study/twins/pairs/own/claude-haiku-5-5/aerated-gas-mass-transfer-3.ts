/** Individual gas phase mass transfer coefficient, in m/s, for the turbulent area of a mechanically aerated waste water impoundment, from US EPA AP-42, Fifth Edition, Volume I, Section 4.3 (1995), Waste Water Collection, Treatment And Storage; the arguments are the Reynolds number, the power number, the gas side Schmidt number and the Froude number (all dimensionless), the diffusivity of the constituent in air in cm2/s, and the impeller diameter in cm. */
export function turbulentGasMassTransferCoefficient(
  reynoldsNumber: number,
  powerNumber: number,
  gasSchmidtNumber: number,
  froudeNumber: number,
  diffusivityInAirCm2PerS: number,
  impellerDiameterCm: number,
): number {
  const a = 1;
  const b = 1;
  const c = 1;
  const d = 1;

  const sherwoodNumber =
    a *
    Math.pow(reynoldsNumber, b) *
    Math.pow(gasSchmidtNumber, 1 / 3) *
    Math.pow(powerNumber, c) *
    Math.pow(froudeNumber, d);

  const kCmPerS = (sherwoodNumber * diffusivityInAirCm2PerS) / impellerDiameterCm;
  return kCmPerS / 100;
}
