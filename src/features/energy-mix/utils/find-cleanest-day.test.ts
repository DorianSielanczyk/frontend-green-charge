import { describe, expect, it } from "vitest";
import type { DailySummary } from "../types";
import { findCleanestDate } from "./find-cleanest-day";

function summary(date: string, cleanEnergyPercentage: number): DailySummary {
  return {
    date,
    cleanEnergyPercentage,
    averageGenerationByFuel: {},
    intervalCount: 48,
  };
}

describe("findCleanestDate", () => {
  it("returns the date with the highest clean energy share", () => {
    const summaries = [
      summary("2026-12-07", 41.2),
      summary("2026-12-08", 63.5),
      summary("2026-12-09", 55.0),
    ];

    expect(findCleanestDate(summaries)).toBe("2026-12-08");
  });

  it("returns the first day on a tie", () => {
    const summaries = [summary("2026-12-07", 50), summary("2026-12-08", 50)];

    expect(findCleanestDate(summaries)).toBe("2026-12-07");
  });

  it("returns undefined for an empty list", () => {
    expect(findCleanestDate([])).toBeUndefined();
  });
});
