import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ReservationLimit } from "./reservation-limit";

describe("ReservationLimit", () => {
  it("shows how many reservations are active out of the maximum", () => {
    render(<ReservationLimit activeCount={1} />);

    expect(
      screen.getByText(
        "Możesz mieć maksymalnie 3 aktywne rezerwacje. Aktywne teraz: 1.",
      ),
    ).toBeInTheDocument();
  });

  it("shows a limit reached message when all slots are used", () => {
    render(<ReservationLimit activeCount={3} />);

    expect(
      screen.getByText(/Osiągnięto limit 3 aktywnych rezerwacji/),
    ).toBeInTheDocument();
  });
});
