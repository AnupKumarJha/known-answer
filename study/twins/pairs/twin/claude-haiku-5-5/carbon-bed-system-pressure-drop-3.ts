/** Total system pressure drop, in inches of water, of a fixed-bed carbon adsorber filled with Calgon "PCB" 4 x 10 mesh carbon, the pressure drop through the bed plus the allowance for miscellaneous losses, from US EPA, EPA Air Pollution Control Cost Manual, Seventh Edition, Section 3.1, Chapter 1, Carbon Adsorbers (October 2018); the arguments are the carbon bed thickness in ft and the superficial bed velocity in ft/min. */
export function carbonAdsorberSystemPressureDrop(bedThicknessFt: number, superficialBedVelocityFtPerMin: number): number {
  const bedDropPerFoot = 0.03679 * superficialBedVelocityFtPerMin + 1.274e-2 * superficialBedVelocityFtPerMin ** 2;
  return bedThicknessFt * bedDropPerFoot + 1;
}
