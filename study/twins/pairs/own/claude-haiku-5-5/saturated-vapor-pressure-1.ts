/** Saturated vapor pressure of air in millibars, for computing reference crop evapotranspiration, from air temperature in degrees Fahrenheit (USDA Soil Conservation Service, National Engineering Handbook, Part 623, Chapter 2, Irrigation Water Requirements, 1993, equation 2-11). */
export function saturatedVaporPressure(airTempF: number): number {
  return (
    33.8639 *
    ((0.00738 * airTempF + 0.8072) ** 8 -
      0.000019 * Math.abs(1.8 * airTempF + 48) +
      0.001316)
  );
}
