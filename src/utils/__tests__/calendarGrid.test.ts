import {
  addMonths,
  clampDay,
  getMonthGrid,
  isDayInRange,
  isMonthInRange,
  isSameDay,
} from "../calendarGrid";

describe("calendarGrid", () => {
  it("builds a 42-day grid starting on the Sunday before the 1st", () => {
    const grid = getMonthGrid(2024, 1); // Feb 2024 starts on a Thursday
    expect(grid).toHaveLength(42);
    expect(grid[0].getDay()).toBe(0);
    expect(isSameDay(grid[4], new Date(2024, 1, 1))).toBe(true);
    expect(isSameDay(grid[32], new Date(2024, 1, 29))).toBe(true);
  });

  it("includes today even when maxDate is earlier the same day", () => {
    const morning = new Date(2024, 2, 5, 8);
    const evening = new Date(2024, 2, 5, 20);
    expect(isDayInRange(evening, undefined, morning)).toBe(true);
    expect(isDayInRange(new Date(2024, 2, 6), undefined, evening)).toBe(false);
    expect(isDayInRange(new Date(2024, 2, 4), evening)).toBe(false);
  });

  it("clamps month moves to the end of shorter months", () => {
    expect(isSameDay(addMonths(new Date(2024, 0, 31), 1), new Date(2024, 1, 29))).toBe(true);
    expect(isSameDay(addMonths(new Date(2024, 0, 15), -1), new Date(2023, 11, 15))).toBe(true);
  });

  it("clamps days and months to the allowed range", () => {
    const min = new Date(2023, 5, 10);
    const max = new Date(2024, 2, 5);
    expect(isSameDay(clampDay(new Date(2025, 0, 1), min, max), max)).toBe(true);
    expect(isSameDay(clampDay(new Date(2020, 0, 1), min, max), min)).toBe(true);
    expect(isMonthInRange(2023, 5, min, max)).toBe(true);
    expect(isMonthInRange(2023, 4, min, max)).toBe(false);
    expect(isMonthInRange(2024, 3, min, max)).toBe(false);
  });
});
