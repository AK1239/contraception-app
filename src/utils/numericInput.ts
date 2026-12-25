/** Units whose readings are commonly recorded with a decimal point. */
const DECIMAL_UNITS = new Set(["kg", "cm", "kg/m²", "g/dL"]);

export function unitAllowsDecimal(unit: string | undefined): boolean {
  return unit !== undefined && DECIMAL_UNITS.has(unit);
}

/**
 * Strip anything that can't be part of a number; a comma counts as a decimal
 * point. Decimals are always kept: dropping the point would turn "2.5" into 25.
 */
export function sanitizeNumericText(text: string): string {
  const cleaned = text.replace(/,/g, ".").replace(/[^0-9.]/g, "");
  const [whole, ...fraction] = cleaned.split(".");
  return fraction.length === 0 ? whole : `${whole}.${fraction.join("")}`;
}

export function parseNumericText(text: string): number | undefined {
  const value = parseFloat(text);
  return isNaN(value) ? undefined : value;
}

interface EntryLimits {
  min?: number;
  max?: number;
  allowDecimal?: boolean;
}

/**
 * True once a whole number has as many digits as its maximum and is in range,
 * i.e. nothing more can sensibly be typed. Never true for decimals, where the
 * user may still be about to enter the fraction.
 */
export function isNumericEntryComplete(
  text: string,
  { min, max, allowDecimal }: EntryLimits
): boolean {
  if (allowDecimal || max === undefined || text.includes(".")) return false;
  const value = parseNumericText(text);
  if (value === undefined || text.length < String(max).length) return false;
  return value <= max && (min === undefined || value >= min);
}
