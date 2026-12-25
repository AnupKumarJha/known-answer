const DENSITY_INTERCEPT_GCM3 = 0;
const DENSITY_PER_DEG_C_GCM3 = 0;
const DENSITY_PER_MS_GCM3 = 0;

/** Average snow cover density, in grams per cubic centimeter, over a period of the snow season in Alaska, the northern contiguous United States and Canada, from both air temperature and wind speed, by the empirical relation of Bates and Bilello (1966) as given in US Army Cold Regions Research and Engineering Laboratory (CRREL) Special Report 95-23 (1995), "Estimated Snow Parameters for Vehicle Mobility Modeling in Korea, Germany and Interior Alaska"; averageAirTemperatureC is the average air temperature of the period in degrees Celsius, averageWindSpeedMs its average wind speed in meters per second. */
export function averageSnowCoverDensityGcm3(
  averageAirTemperatureC: number,
  averageWindSpeedMs: number,
): number {
  return (
    DENSITY_INTERCEPT_GCM3 +
    DENSITY_PER_DEG_C_GCM3 * averageAirTemperatureC +
    DENSITY_PER_MS_GCM3 * averageWindSpeedMs
  );
}
