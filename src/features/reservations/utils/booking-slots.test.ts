import { describe, expect, it } from "vitest";
import {
  getBookableDays,
  getBookingWindowEnd,
  toStartDate,
  toSlot,
} from "./booking-slots";

describe("getBookingWindowEnd", () => {
  it("ends at midnight UTC three days after today in UTC", () => {
    const now = new Date("2026-12-07T21:15:00Z");

    expect(getBookingWindowEnd(now).toISOString()).toBe(
      "2026-12-10T00:00:00.000Z",
    );
  });
});

describe("getBookableDays", () => {
  // Local times keep these tests independent of the machine time zone.
  const now = new Date(2026, 11, 7, 10, 10);

  it("starts from the next half hour today", () => {
    const [today] = getBookableDays(now);

    expect(today.offset).toBe(0);
    expect(today.times[0]).toBe("10:30");
  });

  it("offers full days after today", () => {
    const [, tomorrow] = getBookableDays(now);

    expect(tomorrow.offset).toBe(1);
    expect(tomorrow.times[0]).toBe("00:00");
  });

  it("never offers a start time in the past or outside the booking window", () => {
    const windowEnd = getBookingWindowEnd(now);

    for (const day of getBookableDays(now)) {
      for (const time of day.times) {
        const start = toStartDate(day.date, time);
        expect(start > now && start < windowEnd).toBe(true);
      }
    }
  });
});

describe("toStartDate", () => {
  it("combines a day and a time in local time", () => {
    const result = toStartDate(new Date(2026, 11, 8), "14:30");

    expect(result).toEqual(new Date(2026, 11, 8, 14, 30));
  });
});

describe("toSlot", () => {
  it("returns the local day key and time of a moment", () => {
    expect(toSlot(new Date(2026, 11, 8, 13, 30))).toEqual({
      dayKey: "2026-12-08",
      time: "13:30",
    });
  });
});
