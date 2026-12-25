/** Flood flow in cubic feet per second that has a 1 percent chance of being exceeded in any year, for a small stream in region F of Minnesota, from drainage area in square miles and precipitation minus potential evaporation in millimetres (US Geological Survey, Scientific Investigations Report 2023-5079, 2023, Techniques for Estimating the Magnitude and Frequency of Peak Flows on Small Streams in Minnesota, Excluding the Rainy River Basin, Based on Data Through Water Year 2019). */
export function minnesotaPeakFlow(areaSqMi: number, pmpeMm: number): number {
  const logFlow = 2.446 + 0.519 * Math.log10(areaSqMi) + 0.003 * pmpeMm;
  return 10 ** logFlow;
}
