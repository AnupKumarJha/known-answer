const AIR_DENSITY = 1.22;

const DRAG_COEFFICIENT = 0.0013;

const EARTH_ROTATION_RATE = 7.2921e-5;

const MPS_PER_KNOT = 1852 / 3600;

const RADIANS_PER_DEGREE = Math.PI / 180;

const TONS_PER_100M = 100 / 1000;

/** Coastal upwelling index, in metric tons per second per 100 meters of coast (positive for offshore transport), from wind-driven Ekman transport in the Northern Hemisphere, as computed by the program UPWELL in NOAA Western Region Computer Programs and Problems NWS WRCP No. 15 (1980), "Two FORTRAN Applications of Wind-Driven Ekman Water Transport Theory: Upwelling Index and Storm Tide"; latitudeDeg is the latitude in degrees, coastlineNormalDeg the offshore direction of the coastline normal in degrees clockwise from north, windSpeedKnots the wind speed in knots, windDirectionDeg the direction the wind blows from in degrees clockwise from north. */
export function upwellingIndex(latitudeDeg: number, coastlineNormalDeg: number, windSpeedKnots: number, windDirectionDeg: number): number {
  const coriolis = 2 * EARTH_ROTATION_RATE * Math.sin(latitudeDeg * RADIANS_PER_DEGREE);

  const windSpeed = windSpeedKnots * MPS_PER_KNOT;
  const stress = AIR_DENSITY * DRAG_COEFFICIENT * windSpeed * windSpeed;

  const transport = stress / coriolis;

  const transportDirectionDeg = windDirectionDeg + 270;

  const offshoreFraction = Math.cos((transportDirectionDeg - coastlineNormalDeg) * RADIANS_PER_DEGREE);

  return transport * offshoreFraction * TONS_PER_100M;
}
