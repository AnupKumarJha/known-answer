/** Wind chill temperature in °F, from air temperature in °F and wind speed in miles per hour (US National Weather Service, 2001). */
export function windChill(tempF: number, windMph: number): number {
  if (tempF > 50 || windMph <= 33) return NaN;
  const v = windMph ** 0.16;
  return 35.74 + 0.6215 * tempF - 35.75 * v + 0.4275 * tempF * v;
}
