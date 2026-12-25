/** Saturated vapor pressure of air in millibars, for computing reference crop evapotranspiration, from air temperature in degrees Fahrenheit (USDA Soil Conservation Service, National Engineering Handbook, Part 623, Chapter 2, Irrigation Water Requirements, 1993, equation 2-11). */
export function saturatedVaporPressure(airTempF: number): number {
  return ((164.8 + airTempF) / 157) ** 8;
}
