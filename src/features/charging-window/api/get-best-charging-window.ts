import { queryOptions, useQuery } from "@tanstack/react-query";
import { apiGet } from "@/shared/lib/api-client";
import type { ChargingWindow } from "../types";

export function getBestChargingWindow(
  hours: number,
  signal?: AbortSignal,
): Promise<ChargingWindow> {
  return apiGet<ChargingWindow>(
    `/api/best-charging-window?hours=${hours}`,
    signal,
  );
}

export function bestChargingWindowQueryOptions(hours: number) {
  return queryOptions({
    queryKey: ["charging-window", hours],
    queryFn: ({ signal }) => getBestChargingWindow(hours, signal),
  });
}

export function useBestChargingWindow(hours: number | null) {
  return useQuery({
    ...bestChargingWindowQueryOptions(hours ?? 0),
    enabled: hours !== null,
  });
}
