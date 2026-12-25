/** Individual gas phase mass transfer coefficient, in m/s, for the turbulent area of a mechanically aerated waste water impoundment, from US EPA AP-42, Fifth Edition, Volume I, Section 4.3 (1995), Waste Water Collection, Treatment And Storage; the arguments are the Reynolds number, the power number, the gas side Schmidt number and the Froude number (all dimensionless), the diffusivity of the constituent in air in cm2/s, and the impeller diameter in cm. */
export function turbulentGasMassTransferCoefficient(reynoldsNumber: number, powerNumber: number, gasSchmidtNumber: number, froudeNumber: number, diffusivityInAirCm2PerS: number, impellerDiameterCm: number): number {
  const airMolecularWeight = 29;
  const flow = 1.35e-7 * reynoldsNumber ** 1.19 * powerNumber ** 0.4;
  const properties = gasSchmidtNumber ** 0.5 * froudeNumber ** -0.21;
  return (flow * properties * diffusivityInAirCm2PerS * airMolecularWeight) / impellerDiameterCm;
}
