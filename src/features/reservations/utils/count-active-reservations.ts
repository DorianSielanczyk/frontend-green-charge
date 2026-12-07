import type { Reservation } from "../types";

export function countActiveReservations(
  reservations: Reservation[],
  now: Date = new Date(),
): number {
  return reservations.filter(
    (reservation) => new Date(reservation.endsAt) > now,
  ).length;
}
