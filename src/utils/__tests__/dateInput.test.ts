import { toInputDateString, fromInputDateString, toValidDate } from "../dateInput";

describe("dateInput", () => {
  describe("toInputDateString", () => {
    it("formats a date as YYYY-MM-DD", () => {
      expect(toInputDateString(new Date("2024-03-05T15:00:00"))).toBe("2024-03-05");
    });
  });

  describe("fromInputDateString", () => {
    it("parses YYYY-MM-DD without timezone day shift", () => {
      const date = fromInputDateString("2024-03-05");
      expect(date.getFullYear()).toBe(2024);
      expect(date.getMonth()).toBe(2);
      expect(date.getDate()).toBe(5);
    });
  });

  describe("toValidDate", () => {
    it("accepts dates and the ISO strings persisted storage returns", () => {
      const date = new Date("2024-03-05T12:00:00");
      expect(toValidDate(date)).toBe(date);
      expect(toValidDate(date.toISOString())?.getTime()).toBe(date.getTime());
    });

    it("returns undefined instead of an Invalid Date", () => {
      expect(toValidDate(undefined)).toBeUndefined();
      expect(toValidDate("")).toBeUndefined();
      expect(toValidDate("not a date")).toBeUndefined();
      expect(toValidDate(new Date(NaN))).toBeUndefined();
    });
  });
});
