const AIR_DENSITY_KG_M3 = 1.22;
const DRAG_COEFFICIENT = 0.0013;
const METERS_PER_SECOND_PER_KNOT = 0.514444;
const EARTH_ROTATION_RAD_S = 7.292115e-5;
const RADIANS_PER_DEGREE = Math.PI / 180;

/** Coastal upwelling index, in metric tons per second per 100 meters of coast (positive for offshore transport), from wind-driven Ekman transport in the Northern Hemisphere, as computed by the program UPWELL in NOAA Western Region Computer Programs and Problems NWS WRCP No. 15 (1980), "Two FORTRAN Applications of Wind-Driven Ekman Water Transport Theory: Upwelling Index and Storm Tide"; latitudeDeg is the latitude in degrees, coastlineNormalDeg the offshore direction of the coastline normal in degrees clockwise from north, windSpeedKnots the wind speed in knots, windDirectionDeg the direction the wind blows from in degrees clockwise from north. */
export function upwellingIndex(latitudeDeg: number, coastlineNormalDeg: number, windSpeedKnots: number, windDirectionDeg: number): number {
  const windSpeed = windSpeedKnots * METERS_PER_SECOND_PER_KNOT;
  const windStress = AIR_DENSITY_KG_M3 * DRAG_COEFFICIENT * windSpeed * windSpeed;
  const coriolis = 2 * EARTH_ROTATION_RAD_S * Math.sin(latitudeDeg * RADIANS_PER_DEGREE);
  const ekmanTransport = windStress / coriolis;

  const offshoreAngle = (windDirectionDeg - 90 - coastlineNormalDeg) * RADIANS_PER_DEGREE;

  return (ekmanTransport * Math.cos(offshoreAngle) * 100) / 1000;
}
