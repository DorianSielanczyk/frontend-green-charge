import type { DailySummary } from "../types";

export function findCleanestDate(
  summaries: DailySummary[],
): string | undefined {
  let cleanest: DailySummary | undefined;

  for (const summary of summaries) {
    if (
      !cleanest ||
      summary.cleanEnergyPercentage > cleanest.cleanEnergyPercentage
    ) {
      cleanest = summary;
    }
  }

  return cleanest?.date;
}
