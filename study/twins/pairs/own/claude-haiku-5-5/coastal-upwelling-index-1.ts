/** Coastal upwelling index, in metric tons per second per 100 meters of coast (positive for offshore transport), from wind-driven Ekman transport in the Northern Hemisphere, as computed by the program UPWELL in NOAA Western Region Computer Programs and Problems NWS WRCP No. 15 (1980), "Two FORTRAN Applications of Wind-Driven Ekman Water Transport Theory: Upwelling Index and Storm Tide"; latitudeDeg is the latitude in degrees, coastlineNormalDeg the offshore direction of the coastline normal in degrees clockwise from north, windSpeedKnots the wind speed in knots, windDirectionDeg the direction the wind blows from in degrees clockwise from north. */
export function upwellingIndex(latitudeDeg: number, coastlineNormalDeg: number, windSpeedKnots: number, windDirectionDeg: number): number {
  const DEG_TO_RAD = Math.PI / 180;
  const OMEGA = 7.2921e-5;
  const RHO_AIR = 1.226;
  const RHO_SEA = 1025;
  const CD = 1.3e-3;
  const KNOT_TO_MS = 0.514444;
  const COAST_LENGTH = 100;

  const f = 2 * OMEGA * Math.sin(latitudeDeg * DEG_TO_RAD);
  if (f === 0) {
    return NaN;
  }

  const speed = windSpeedKnots * KNOT_TO_MS;
  const toRad = (windDirectionDeg + 180) * DEG_TO_RAD;
  const wx = speed * Math.sin(toRad);
  const wy = speed * Math.cos(toRad);

  const tau = RHO_AIR * CD * speed;
  const tauX = tau * wx;
  const tauY = tau * wy;

  const transportX = tauY / (RHO_SEA * f);
  const transportY = -tauX / (RHO_SEA * f);

  const normalRad = coastlineNormalDeg * DEG_TO_RAD;
  const nx = Math.sin(normalRad);
  const ny = Math.cos(normalRad);

  const offshoreTransportPerMeter = transportX * nx + transportY * ny;
  const volumeFlux = offshoreTransportPerMeter * COAST_LENGTH;
  return (volumeFlux * RHO_SEA) / 1000;
}
