import { Year } from './types';

export const FIRST_YEAR: Year = 1995;
export const LAST_YEAR: Year = 2025;

export const YEARS: Array<Year> = Array.from(
  { length: LAST_YEAR - FIRST_YEAR + 1 },
  (_, i) => (FIRST_YEAR + i) as Year
);

export type YearRange = { from: Year; to: Year };
