/** Predicted total stem bark dry weight (biomass) in pounds, before any reduction or harmonization, of a Douglas-fir tree growing in the Marine Division (ecodivision 240), from diameter at breast height in inches and total tree height in feet (US Forest Service, General Technical Report WO-104, 2023, A National-Scale Tree Volume, Biomass, and Carbon Modeling System for the United States). */
export function douglasFirBarkWeight(dbhIn: number, heightFt: number): number {
  return 0.009106538193 * dbhIn ** 1.437894424586 * heightFt ** 1.336514272981;
}
