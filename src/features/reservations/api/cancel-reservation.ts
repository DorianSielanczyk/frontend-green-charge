import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiDelete } from "@/shared/lib/api-client";
import { userIdHeader } from "@/shared/lib/user-id";
import { reservationsQueryKey } from "./get-reservations";

export function cancelReservation(id: number): Promise<void> {
  return apiDelete(`/api/reservations/${id}`, userIdHeader());
}

export function useCancelReservation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelReservation,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: reservationsQueryKey }),
  });
}
