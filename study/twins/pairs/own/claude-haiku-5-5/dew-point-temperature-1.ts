/** Dew point temperature in degrees Fahrenheit, for computing reference crop evapotranspiration from weather station data, from the actual vapor pressure of the air in millibars (USDA Soil Conservation Service, National Engineering Handbook, Part 623, Chapter 2, Irrigation Water Requirements, 1993, equation 2-13). */
export function dewPointTemperature(vaporPressureMb: number): number {
  const vaporPressureKpa = vaporPressureMb / 10;
  const lnE = Math.log(vaporPressureKpa);
  const celsius = (116.91 + 237.3 * lnE) / (16.78 - lnE);
  return (celsius * 9) / 5 + 32;
}
