import type { Reservation } from "../types";

export function isActiveReservation(
  reservation: Reservation,
  now: Date = new Date(),
): boolean {
  return new Date(reservation.endsAt) > now;
}

export function countActiveReservations(
  reservations: Reservation[],
  now: Date = new Date(),
): number {
  return reservations.filter((reservation) =>
    isActiveReservation(reservation, now),
  ).length;
}
