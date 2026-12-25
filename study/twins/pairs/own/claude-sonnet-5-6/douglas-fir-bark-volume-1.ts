/** Gross total stem bark volume in cubic feet of a Douglas-fir tree growing in the Marine Division (ecodivision 240), from diameter at breast height in inches and total tree height in feet (US Forest Service, General Technical Report WO-104, 2023, A National-Scale Tree Volume, Biomass, and Carbon Modeling System for the United States). */
export function douglasFirBarkVolume(dbhIn: number, heightFt: number): number {
  const a = 0.000647;
  const b = 1.9;
  const c = 0.9;

  return a * Math.pow(dbhIn, b) * Math.pow(heightFt, c);
}
