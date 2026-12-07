import { queryOptions, useQuery } from "@tanstack/react-query";
import { apiGet } from "@/shared/lib/api-client";
import { userIdHeader } from "@/shared/lib/user-id";
import type { Reservation } from "../types";

export const reservationsQueryKey = ["reservations"];

export function getReservations(signal?: AbortSignal): Promise<Reservation[]> {
  return apiGet<Reservation[]>("/api/reservations", signal, userIdHeader());
}

export const reservationsQueryOptions = queryOptions({
  queryKey: reservationsQueryKey,
  queryFn: ({ signal }) => getReservations(signal),
  staleTime: 0,
});

export function useReservations() {
  return useQuery(reservationsQueryOptions);
}
