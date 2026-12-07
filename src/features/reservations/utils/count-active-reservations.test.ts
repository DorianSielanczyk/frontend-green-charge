import { describe, expect, it } from "vitest";
import type { Reservation } from "../types";
import { countActiveReservations } from "./count-active-reservations";

function reservation(id: number, endsAt: string): Reservation {
  return {
    id,
    chargerId: 1,
    chargerName: "A",
    chargerLocation: "P1",
    startsAt: endsAt,
    endsAt,
  };
}

describe("countActiveReservations", () => {
  const now = new Date("2026-12-08T12:00:00Z");

  it("counts only reservations that have not ended yet", () => {
    const reservations = [
      reservation(1, "2026-12-08T11:00:00Z"),
      reservation(2, "2026-12-08T13:00:00Z"),
      reservation(3, "2026-12-09T09:00:00Z"),
    ];

    expect(countActiveReservations(reservations, now)).toBe(2);
  });

  it("treats a reservation ending exactly now as finished", () => {
    expect(
      countActiveReservations([reservation(1, "2026-12-08T12:00:00Z")], now),
    ).toBe(0);
  });

  it("returns zero for an empty list", () => {
    expect(countActiveReservations([], now)).toBe(0);
  });
});
