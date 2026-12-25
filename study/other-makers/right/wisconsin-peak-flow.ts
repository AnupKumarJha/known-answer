/** Flood flow in cubic feet per second that has a 1 percent chance of being exceeded in any year, for a stream in region 3 of Wisconsin, from drainage area in square miles, open water in percent and wetland in percent (US Geological Survey, Scientific Investigations Report 2022-5118, 2023, Estimating Flood Magnitude and Frequency for Unregulated Streams in Wisconsin). */
export function wisconsinPeakFlow(areaSqMi: number, openWaterPct: number, wetlandPct: number): number {
  const logFlow = 2.31 + 0.757 * Math.log10(areaSqMi) - 0.63 * Math.log10(openWaterPct + 1) - 0.0174 * wetlandPct;
  return 10 ** logFlow;
}
