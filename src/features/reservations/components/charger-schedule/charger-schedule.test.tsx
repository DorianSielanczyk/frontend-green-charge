import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ReservedSlot } from "../../types";
import type { BookableDay } from "../../utils/booking-slots";
import { ChargerSchedule } from "./charger-schedule";

const days: BookableDay[] = [
  {
    key: "2026-12-08",
    date: new Date(2026, 11, 8),
    offset: 1,
    times: ["00:00"],
  },
];

const slots: ReservedSlot[] = [
  {
    startsAt: new Date(2026, 11, 8, 10).toISOString(),
    endsAt: new Date(2026, 11, 8, 12).toISOString(),
    isMine: false,
  },
  {
    startsAt: new Date(2026, 11, 8, 15).toISOString(),
    endsAt: new Date(2026, 11, 8, 16).toISOString(),
    isMine: true,
  },
];

const now = new Date(2026, 11, 7, 20);

describe("ChargerSchedule", () => {
  it("shows the charger name in the heading", () => {
    render(
      <ChargerSchedule
        chargerName="GC-001"
        days={days}
        slots={[]}
        hasConflict={false}
        now={now}
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Zajętość: GC-001" }),
    ).toBeInTheDocument();
  });

  it("describes busy slots and own reservations", () => {
    render(
      <ChargerSchedule
        chargerName="GC-001"
        days={days}
        slots={slots}
        hasConflict={false}
        now={now}
      />,
    );

    expect(screen.getByText(/^Zajęte 10:00/)).toBeInTheDocument();
    expect(screen.getByText(/^Twoja rezerwacja 15:00/)).toBeInTheDocument();
  });

  it("marks the selected range as a conflict when it overlaps", () => {
    render(
      <ChargerSchedule
        chargerName="GC-001"
        days={days}
        slots={slots}
        selection={{
          start: new Date(2026, 11, 8, 11),
          end: new Date(2026, 11, 8, 13),
        }}
        hasConflict
        now={now}
      />,
    );

    expect(screen.getByText(/^Wybrany termin koliduje/)).toBeInTheDocument();
  });
});
