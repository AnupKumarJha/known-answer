const BED_PRESSURE_DROP_COEFFICIENT = 1.0;
const BED_PRESSURE_DROP_VELOCITY_EXPONENT = 1.0;
const MISCELLANEOUS_LOSSES_IN_H2O = 0.0;

/** Total system pressure drop, in inches of water, of a fixed-bed carbon adsorber filled with Calgon "PCB" 4 x 10 mesh carbon, the pressure drop through the bed plus the allowance for miscellaneous losses, from US EPA, EPA Air Pollution Control Cost Manual, Seventh Edition, Section 3.1, Chapter 1, Carbon Adsorbers (October 2018); the arguments are the carbon bed thickness in ft and the superficial bed velocity in ft/min. */
export function carbonAdsorberSystemPressureDrop(bedThicknessFt: number, superficialBedVelocityFtPerMin: number): number {
  if (!Number.isFinite(bedThicknessFt) || bedThicknessFt < 0) {
    throw new RangeError("bedThicknessFt must be a non-negative finite number");
  }
  if (!Number.isFinite(superficialBedVelocityFtPerMin) || superficialBedVelocityFtPerMin < 0) {
    throw new RangeError("superficialBedVelocityFtPerMin must be a non-negative finite number");
  }

  const bedPressureDrop =
    BED_PRESSURE_DROP_COEFFICIENT *
    bedThicknessFt *
    Math.pow(superficialBedVelocityFtPerMin, BED_PRESSURE_DROP_VELOCITY_EXPONENT);

  return bedPressureDrop + MISCELLANEOUS_LOSSES_IN_H2O;
}
