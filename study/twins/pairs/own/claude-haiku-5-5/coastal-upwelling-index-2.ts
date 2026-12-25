/** Coastal upwelling index, in metric tons per second per 100 meters of coast (positive for offshore transport), from wind-driven Ekman transport in the Northern Hemisphere, as computed by the program UPWELL in NOAA Western Region Computer Programs and Problems NWS WRCP No. 15 (1980), "Two FORTRAN Applications of Wind-Driven Ekman Water Transport Theory: Upwelling Index and Storm Tide"; latitudeDeg is the latitude in degrees, coastlineNormalDeg the offshore direction of the coastline normal in degrees clockwise from north, windSpeedKnots the wind speed in knots, windDirectionDeg the direction the wind blows from in degrees clockwise from north. */
export function upwellingIndex(latitudeDeg: number, coastlineNormalDeg: number, windSpeedKnots: number, windDirectionDeg: number): number {
  const KNOT_TO_MS = 0.514444;
  const AIR_DENSITY = 1.226;
  const WATER_DENSITY = 1025;
  const DRAG_COEFFICIENT = 1.3e-3;
  const EARTH_OMEGA = 7.2921e-5;
  const DEG = Math.PI / 180;

  const speed = windSpeedKnots * KNOT_TO_MS;
  const stress = AIR_DENSITY * DRAG_COEFFICIENT * speed * speed;

  const theta = windDirectionDeg * DEG;
  const tauEast = -stress * Math.sin(theta);
  const tauNorth = -stress * Math.cos(theta);

  const f = 2 * EARTH_OMEGA * Math.sin(latitudeDeg * DEG);

  const ekmanEast = tauNorth / (WATER_DENSITY * f);
  const ekmanNorth = -tauEast / (WATER_DENSITY * f);

  const normal = coastlineNormalDeg * DEG;
  const offshoreVolumeTransport = ekmanEast * Math.sin(normal) + ekmanNorth * Math.cos(normal);

  return offshoreVolumeTransport * 100 * WATER_DENSITY / 1000;
}
