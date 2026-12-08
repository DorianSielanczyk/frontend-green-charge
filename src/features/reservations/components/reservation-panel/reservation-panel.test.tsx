import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ReservationsPanel } from "./reservation-panel";

vi.mock("../reservation-form/reservation-form", () => ({
  ReservationForm: ({
    onShowReservations,
  }: {
    onShowReservations: () => void;
  }) => <button onClick={onShowReservations}>Show list</button>,
}));

vi.mock("../reservation-list/reservation-list", () => ({
  ReservationList: ({ onNewReservation }: { onNewReservation: () => void }) => (
    <button onClick={onNewReservation}>Show form</button>
  ),
}));

describe("ReservationsPanel", () => {
  it("starts with the reservation form", () => {
    render(<ReservationsPanel />);

    expect(
      screen.getByRole("button", { name: "Show list" }),
    ).toBeInTheDocument();
  });

  it("switches between the form and the list", () => {
    render(<ReservationsPanel />);

    fireEvent.click(screen.getByRole("button", { name: "Show list" }));
    expect(
      screen.getByRole("button", { name: "Show form" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Show form" }));
    expect(
      screen.getByRole("button", { name: "Show list" }),
    ).toBeInTheDocument();
  });
});
