/** Wave runup R, in meters, on a riprap-protected embankment slope, by the general runup equation with its best-fit coefficients (not the rounded coefficients of ETL 1110-2-221) in US Army Corps of Engineers, Coastal Engineering Research Center, Technical Paper No. 81-5 (1981), "Design of Riprap Revetments for Protection Against Wave Attack"; waveHeightM is the wave height at the toe of the structure in meters, wavePeriodS the wave period in seconds, cotSlope the cotangent of the angle between the embankment face and the horizontal. */
export function riprapWaveRunupM(waveHeightM: number, wavePeriodS: number, cotSlope: number): number {
  const deepwaterLengthM = (9.8 * wavePeriodS ** 2) / (2 * Math.PI);
  return (waveHeightM * 0.956) / (0.398 + Math.sqrt(waveHeightM / deepwaterLengthM) * cotSlope);
}
