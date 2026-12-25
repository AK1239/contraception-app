/**
 * Pure date helpers behind the CalendarPicker. All comparisons are by calendar
 * day, so a time-of-day on either side never excludes a valid date.
 */

const DAYS_IN_GRID = 42;

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function isSameDay(a: Date | undefined, b: Date | undefined): boolean {
  return !!a && !!b && startOfDay(a).getTime() === startOfDay(b).getTime();
}

export function isDayInRange(date: Date, minDate?: Date, maxDate?: Date): boolean {
  const day = startOfDay(date).getTime();
  if (minDate && day < startOfDay(minDate).getTime()) return false;
  if (maxDate && day > startOfDay(maxDate).getTime()) return false;
  return true;
}

export function clampDay(date: Date, minDate?: Date, maxDate?: Date): Date {
  if (minDate && startOfDay(date) < startOfDay(minDate)) return startOfDay(minDate);
  if (maxDate && startOfDay(date) > startOfDay(maxDate)) return startOfDay(maxDate);
  return startOfDay(date);
}

export function addDays(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}

/** Move by whole months, keeping the day where possible (31 Jan + 1 month = 28/29 Feb). */
export function addMonths(date: Date, amount: number): Date {
  const lastDay = new Date(date.getFullYear(), date.getMonth() + amount + 1, 0).getDate();
  return new Date(
    date.getFullYear(),
    date.getMonth() + amount,
    Math.min(date.getDate(), lastDay)
  );
}

/** Six Sunday-first weeks covering the month, so the calendar height never changes. */
export function getMonthGrid(year: number, month: number): Date[] {
  const firstWeekday = new Date(year, month, 1).getDay();
  return Array.from(
    { length: DAYS_IN_GRID },
    (_, i) => new Date(year, month, 1 - firstWeekday + i)
  );
}

/** Whether any day of the month falls inside the allowed range. */
export function isMonthInRange(
  year: number,
  month: number,
  minDate?: Date,
  maxDate?: Date
): boolean {
  if (maxDate && new Date(year, month, 1) > startOfDay(maxDate)) return false;
  if (minDate && new Date(year, month + 1, 0) < startOfDay(minDate)) return false;
  return true;
}
