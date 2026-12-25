/** Dew point temperature in degrees Fahrenheit, for computing reference crop evapotranspiration from weather station data, from the actual vapor pressure of the air in millibars (USDA Soil Conservation Service, National Engineering Handbook, Part 623, Chapter 2, Irrigation Water Requirements, 1993, equation 2-13). */
export function dewPointTemperature(vaporPressureMb: number): number {
  const vaporPressureKpa = vaporPressureMb / 10;
  const lnEa = Math.log(vaporPressureKpa);
  const dewPointCelsius = (116.91 + 237.3 * lnEa) / (16.78 - lnEa);

  return dewPointCelsius * 9 / 5 + 32;
}
