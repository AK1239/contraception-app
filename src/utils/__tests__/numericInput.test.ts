import {
  isNumericEntryComplete,
  parseNumericText,
  sanitizeNumericText,
  unitAllowsDecimal,
} from "../numericInput";

describe("numericInput", () => {
  it("keeps the decimal point so 2.5 never becomes 25", () => {
    expect(sanitizeNumericText("2.5")).toBe("2.5");
    expect(sanitizeNumericText("11,5")).toBe("11.5");
    expect(sanitizeNumericText("1.2.3")).toBe("1.23");
    expect(sanitizeNumericText("3a6")).toBe("36");
  });

  it("parses partial entries without producing NaN", () => {
    expect(parseNumericText("")).toBeUndefined();
    expect(parseNumericText(".")).toBeUndefined();
    expect(parseNumericText("11.")).toBe(11);
  });

  it("completes an entry at full length and in range", () => {
    const age = { min: 10, max: 70 };
    expect(isNumericEntryComplete("3", age)).toBe(false);
    expect(isNumericEntryComplete("36", age)).toBe(true);
    expect(isNumericEntryComplete("99", age)).toBe(false);
  });

  it("does not complete values that could still grow or take a decimal", () => {
    expect(isNumericEntryComplete("80", { min: 40, max: 150 })).toBe(false);
    expect(isNumericEntryComplete("52", { min: 0, max: 500 })).toBe(false);
    expect(isNumericEntryComplete("12", { min: 3, max: 20, allowDecimal: true })).toBe(false);
    expect(isNumericEntryComplete("12", {})).toBe(false);
  });

  it("treats lab and body measurements as decimal", () => {
    expect(unitAllowsDecimal("g/dL")).toBe(true);
    expect(unitAllowsDecimal("years")).toBe(false);
    expect(unitAllowsDecimal(undefined)).toBe(false);
  });
});
