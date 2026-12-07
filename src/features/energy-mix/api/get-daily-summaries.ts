import { queryOptions, useQuery } from "@tanstack/react-query";
import { apiGet } from "@/shared/lib/api-client";
import type { DailySummary } from "../types";

export function getDailySummaries(
  signal?: AbortSignal,
): Promise<DailySummary[]> {
  return apiGet<DailySummary[]>("/api/energy-mix/daily-summaries", signal);
}

export const dailySummariesQueryOptions = queryOptions({
  queryKey: ["energy-mix", "daily-summaries"],
  queryFn: ({ signal }) => getDailySummaries(signal),
});

export function useDailySummaries() {
  return useQuery(dailySummariesQueryOptions);
}
