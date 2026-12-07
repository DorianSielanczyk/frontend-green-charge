import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiPost } from "@/shared/lib/api-client";
import { userIdHeader } from "@/shared/lib/user-id";
import type { CreateReservationRequest, Reservation } from "../types";
import { reservationsQueryKey } from "./get-reservations";
import { reservedSlotsBaseKey } from "./get-reserved-slots";

export function createReservation(
  request: CreateReservationRequest,
): Promise<Reservation> {
  return apiPost<Reservation>("/api/reservations", request, userIdHeader());
}

export function useCreateReservation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createReservation,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: reservationsQueryKey }),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: reservedSlotsBaseKey }),
  });
}
