/**
 * Shared date helpers for questionnaire date inputs across native and web.
 */

/** Format a Date as YYYY-MM-DD for HTML date inputs. */
export function toInputDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Parse YYYY-MM-DD into a local Date at noon to avoid timezone shifts. */
export function fromInputDateString(value: string): Date {
  return new Date(`${value}T12:00:00`);
}

/** Coerce a stored answer (Date, ISO string or timestamp) to a Date, or undefined if unusable. */
export function toValidDate(value: unknown): Date | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  const date = value instanceof Date ? value : new Date(value as string | number);
  return isNaN(date.getTime()) ? undefined : date;
}

/** Format a Date for display, e.g. "5 March 2024" (month spelled out so it can't be misread). */
export function formatDisplayDate(date: Date, locale?: string): string {
  return date.toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
