/** Coastal upwelling index, in metric tons per second per 100 meters of coast (positive for offshore transport), from wind-driven Ekman transport in the Northern Hemisphere, as computed by the program UPWELL in NOAA Western Region Computer Programs and Problems NWS WRCP No. 15 (1980), "Two FORTRAN Applications of Wind-Driven Ekman Water Transport Theory: Upwelling Index and Storm Tide"; latitudeDeg is the latitude in degrees, coastlineNormalDeg the offshore direction of the coastline normal in degrees clockwise from north, windSpeedKnots the wind speed in knots, windDirectionDeg the direction the wind blows from in degrees clockwise from north. */
export function upwellingIndex(latitudeDeg: number, coastlineNormalDeg: number, windSpeedKnots: number, windDirectionDeg: number): number {
  const rad = Math.PI / 180;
  const speedCmS = windSpeedKnots * 51.479;
  const stress = 0.00122 * 0.0012983 * speedCmS * speedCmS;
  const coriolis = 2 * 0.000072921 * Math.sin(latitudeDeg * rad);
  const offshore = Math.cos((windDirectionDeg + 270 - coastlineNormalDeg) * rad);
  return (stress / coriolis) * offshore * 0.01;
}
