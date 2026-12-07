import { queryOptions, useQuery } from "@tanstack/react-query";
import { apiGet } from "@/shared/lib/api-client";
import type { Charger } from "../types";

export function getChargers(signal?: AbortSignal): Promise<Charger[]> {
  return apiGet<Charger[]>("/api/chargers", signal);
}

export const chargersQueryOptions = queryOptions({
  queryKey: ["chargers"],
  queryFn: ({ signal }) => getChargers(signal),
  staleTime: 10 * 60 * 1000,
});

export function useChargers() {
  return useQuery(chargersQueryOptions);
}
