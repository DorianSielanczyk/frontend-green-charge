import {
  keepPreviousData,
  queryOptions,
  useQuery,
} from "@tanstack/react-query";
import { apiGet } from "@/shared/lib/api-client";
import { userIdHeader } from "@/shared/lib/user-id";
import type { ReservedSlot } from "../types";

export const reservedSlotsBaseKey = ["reserved-slots"];

export function getReservedSlots(
  chargerId: number,
  signal?: AbortSignal,
): Promise<ReservedSlot[]> {
  return apiGet<ReservedSlot[]>(
    `/api/chargers/${chargerId}/reserved-slots`,
    signal,
    userIdHeader(),
  );
}

export function reservedSlotsQueryOptions(chargerId: number) {
  return queryOptions({
    queryKey: [...reservedSlotsBaseKey, chargerId],
    queryFn: ({ signal }) => getReservedSlots(chargerId, signal),
    staleTime: 30 * 1000,
    refetchInterval: 60 * 1000,
  });
}

export function useReservedSlots(chargerId: number | undefined) {
  return useQuery({
    ...reservedSlotsQueryOptions(chargerId ?? 0),
    enabled: chargerId !== undefined,
    placeholderData: keepPreviousData,
  });
}
