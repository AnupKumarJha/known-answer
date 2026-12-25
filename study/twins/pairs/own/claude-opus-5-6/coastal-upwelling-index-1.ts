const AIR_DENSITY = 1.22;

const DRAG_COEFFICIENT = 0.0013;

const EARTH_ANGULAR_VELOCITY = 7.2921e-5;

const MPS_PER_KNOT = 1852 / 3600;

const RAD_PER_DEG = Math.PI / 180;

/** Coastal upwelling index, in metric tons per second per 100 meters of coast (positive for offshore transport), from wind-driven Ekman transport in the Northern Hemisphere, as computed by the program UPWELL in NOAA Western Region Computer Programs and Problems NWS WRCP No. 15 (1980), "Two FORTRAN Applications of Wind-Driven Ekman Water Transport Theory: Upwelling Index and Storm Tide"; latitudeDeg is the latitude in degrees, coastlineNormalDeg the offshore direction of the coastline normal in degrees clockwise from north, windSpeedKnots the wind speed in knots, windDirectionDeg the direction the wind blows from in degrees clockwise from north. */
export function upwellingIndex(latitudeDeg: number, coastlineNormalDeg: number, windSpeedKnots: number, windDirectionDeg: number): number {
  const windSpeed = windSpeedKnots * MPS_PER_KNOT;

  const stress = AIR_DENSITY * DRAG_COEFFICIENT * windSpeed * windSpeed;

  const coriolis = 2 * EARTH_ANGULAR_VELOCITY * Math.sin(latitudeDeg * RAD_PER_DEG);

  const transport = stress / coriolis;

  const transportDirectionDeg = windDirectionDeg + 270;

  const offshoreTransport =
    transport * Math.cos((transportDirectionDeg - coastlineNormalDeg) * RAD_PER_DEG);

  return (offshoreTransport * 100) / 1000;
}
