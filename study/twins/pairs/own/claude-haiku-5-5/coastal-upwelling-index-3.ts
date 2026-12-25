/** Coastal upwelling index, in metric tons per second per 100 meters of coast (positive for offshore transport), from wind-driven Ekman transport in the Northern Hemisphere, as computed by the program UPWELL in NOAA Western Region Computer Programs and Problems NWS WRCP No. 15 (1980), "Two FORTRAN Applications of Wind-Driven Ekman Water Transport Theory: Upwelling Index and Storm Tide"; latitudeDeg is the latitude in degrees, coastlineNormalDeg the offshore direction of the coastline normal in degrees clockwise from north, windSpeedKnots the wind speed in knots, windDirectionDeg the direction the wind blows from in degrees clockwise from north. */
export function upwellingIndex(latitudeDeg: number, coastlineNormalDeg: number, windSpeedKnots: number, windDirectionDeg: number): number {
  const AIR_DENSITY = 1.226;
  const DRAG_COEFFICIENT = 1.3e-3;
  const KNOT_TO_MS = 0.514444;
  const EARTH_OMEGA = 7.2921e-5;
  const deg2rad = (d: number): number => (d * Math.PI) / 180;

  const f = 2 * EARTH_OMEGA * Math.sin(deg2rad(latitudeDeg));
  if (f === 0) {
    throw new RangeError("Coriolis parameter is zero; upwelling index is undefined at the equator");
  }

  const speed = windSpeedKnots * KNOT_TO_MS;

  const towardRad = deg2rad(windDirectionDeg + 180);
  const windEast = speed * Math.sin(towardRad);
  const windNorth = speed * Math.cos(towardRad);
  const stressFactor = AIR_DENSITY * DRAG_COEFFICIENT * speed;
  const tauX = stressFactor * windEast;
  const tauY = stressFactor * windNorth;

  const transportEast = tauY / f;
  const transportNorth = -tauX / f;

  const normalRad = deg2rad(coastlineNormalDeg);
  const offshoreEast = Math.sin(normalRad);
  const offshoreNorth = Math.cos(normalRad);

  const offshoreTransport = transportEast * offshoreEast + transportNorth * offshoreNorth;

  return (offshoreTransport * 100) / 1000;
}
