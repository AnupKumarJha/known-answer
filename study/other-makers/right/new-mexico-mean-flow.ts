/** Adjusted harmonic mean flow in cubic feet per second for a New Mexico basin of 200 to 300 square miles below 8,000 feet, from drainage area in square miles, mean elevation in feet and annual precipitation in inches (US Geological Survey, Scientific Investigations Report 2023-5058, 2023, Regression Equations for Estimating the 4-Day, 3-Year Low-Flow Frequency and Adjusted Harmonic Mean Streamflow at Ungaged Sites for Unregulated, Perennial Streams in New Mexico). */
export function newMexicoMeanFlow(areaSqMi: number, elevationFt: number, precipIn: number): number {
  const small = areaSqMi ** 0.99 * elevationFt ** 7.56 * Math.exp(-71.33);
  const large = areaSqMi ** 1.85 * precipIn ** 5.01 * Math.exp(-24.05);
  return (4.94 * large + 5.32 * small) / (4.94 + 5.32);
}
