const A = 0.000031886237;
const B = 1.21260351329;
const C = 1.978577263767;

/** Gross total stem bark volume in cubic feet of a Douglas-fir tree growing in the Marine Division (ecodivision 240), from diameter at breast height in inches and total tree height in feet (US Forest Service, General Technical Report WO-104, 2023, A National-Scale Tree Volume, Biomass, and Carbon Modeling System for the United States). */
export function douglasFirBarkVolume(dbhIn: number, heightFt: number): number {
  return A * Math.pow(dbhIn, B) * Math.pow(heightFt, C);
}
