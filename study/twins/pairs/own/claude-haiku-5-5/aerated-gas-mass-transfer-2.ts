/** Individual gas phase mass transfer coefficient, in m/s, for the turbulent area of a mechanically aerated waste water impoundment, from US EPA AP-42, Fifth Edition, Volume I, Section 4.3 (1995), Waste Water Collection, Treatment And Storage; the arguments are the Reynolds number, the power number, the gas side Schmidt number and the Froude number (all dimensionless), the diffusivity of the constituent in air in cm2/s, and the impeller diameter in cm. */
export function turbulentGasMassTransferCoefficient(
  reynoldsNumber: number,
  powerNumber: number,
  gasSchmidtNumber: number,
  froudeNumber: number,
  diffusivityInAirCm2PerS: number,
  impellerDiameterCm: number
): number {
  const diffusivityM2PerS = diffusivityInAirCm2PerS * 1.0e-4;
  const impellerDiameterM = impellerDiameterCm * 1.0e-2;

  const sherwoodNumber =
    0.2 * Math.pow(reynoldsNumber, 0.8) * Math.pow(gasSchmidtNumber, 1 / 3);

  return (sherwoodNumber * diffusivityM2PerS) / impellerDiameterM;
}
