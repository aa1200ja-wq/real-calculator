export const DAYS_PER_YEAR = 365;
export const DAYS_PER_WEEK = 7;
export const WEEKS_PER_YEAR = 52;
export const MONTHS_PER_YEAR = 12;
export const WEEKS_PER_MONTH = WEEKS_PER_YEAR / MONTHS_PER_YEAR;
export const CALENDAR_WEEKS_PER_YEAR = DAYS_PER_YEAR / DAYS_PER_WEEK;

export function roundTo(value, digits = 2) {
  const factor = 10 ** digits;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function safeDivide(numerator, denominator) {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) {
    return null;
  }
  return numerator / denominator;
}

export function monthsToDate(months, start = new Date()) {
  if (!Number.isFinite(months) || months < 0) return null;
  const date = new Date(start);
  date.setMonth(date.getMonth() + Math.ceil(months));
  return date;
}
