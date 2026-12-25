const AIR_DENSITY = 1.22;
const DRAG_COEFFICIENT = 0.0026;
const EARTH_ROTATION_RATE = 7.292e-5;
const METERS_PER_SECOND_PER_KNOT = 0.514444;

/** Coastal upwelling index, in metric tons per second per 100 meters of coast (positive for offshore transport), from wind-driven Ekman transport in the Northern Hemisphere, as computed by the program UPWELL in NOAA Western Region Computer Programs and Problems NWS WRCP No. 15 (1980), "Two FORTRAN Applications of Wind-Driven Ekman Water Transport Theory: Upwelling Index and Storm Tide"; latitudeDeg is the latitude in degrees, coastlineNormalDeg the offshore direction of the coastline normal in degrees clockwise from north, windSpeedKnots the wind speed in knots, windDirectionDeg the direction the wind blows from in degrees clockwise from north. */
export function upwellingIndex(latitudeDeg: number, coastlineNormalDeg: number, windSpeedKnots: number, windDirectionDeg: number): number {
  const toRadians = Math.PI / 180;
  const windSpeed = windSpeedKnots * METERS_PER_SECOND_PER_KNOT;
  const windStress = AIR_DENSITY * DRAG_COEFFICIENT * windSpeed * windSpeed;
  const coriolis = 2 * EARTH_ROTATION_RATE * Math.sin(latitudeDeg * toRadians);
  const ekmanTransport = windStress / coriolis;

  const transportDirectionDeg = windDirectionDeg + 270;
  const offshoreTransport = ekmanTransport * Math.cos((transportDirectionDeg - coastlineNormalDeg) * toRadians);

  return offshoreTransport * 100 / 1000;
}
