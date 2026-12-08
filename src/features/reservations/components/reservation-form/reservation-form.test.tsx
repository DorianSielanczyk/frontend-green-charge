import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/shared/lib/api-client";
import { useCreateReservation } from "../../api/create-reservation";
import { useChargers } from "../../api/get-chargers";
import { useReservations } from "../../api/get-reservations";
import { useReservedSlots } from "../../api/get-reserved-slots";
import type { Reservation, ReservedSlot } from "../../types";
import { ReservationForm } from "./reservation-form";

vi.mock("../../api/get-chargers", () => ({ useChargers: vi.fn() }));
vi.mock("../../api/get-reservations", () => ({ useReservations: vi.fn() }));
vi.mock("../../api/get-reserved-slots", () => ({ useReservedSlots: vi.fn() }));
vi.mock("../../api/create-reservation", () => ({
  useCreateReservation: vi.fn(),
}));

const mutate = vi.fn();
const now = new Date(2026, 11, 7, 10, 10);

const chargers = [
  { id: 1, name: "Ładowarka A", location: "Parking P1" },
  { id: 2, name: "Ładowarka B", location: "Parking P2" },
];

function futureReservation(id: number): Reservation {
  return {
    id,
    chargerId: 1,
    chargerName: "Ładowarka A",
    chargerLocation: "Parking P1",
    startsAt: new Date(2026, 11, 8, 10, 0).toISOString(),
    endsAt: new Date(2026, 11, 8, 11, 0).toISOString(),
  };
}

function mockReservations(data: Reservation[]) {
  vi.mocked(useReservations).mockReturnValue({ data } as ReturnType<
    typeof useReservations
  >);
}

function mockReservedSlots(data: ReservedSlot[]) {
  vi.mocked(useReservedSlots).mockReturnValue({
    data,
    isError: false,
    error: null,
  } as unknown as ReturnType<typeof useReservedSlots>);
}

function mockCreate(state: Record<string, unknown> = {}) {
  vi.mocked(useCreateReservation).mockReturnValue({
    mutate,
    isPending: false,
    isError: false,
    isSuccess: false,
    error: null,
    data: undefined,
    ...state,
  } as unknown as ReturnType<typeof useCreateReservation>);
}

describe("ReservationForm", () => {
  beforeEach(() => {
    vi.useFakeTimers({ now, toFake: ["Date"] });
    mutate.mockReset();
    vi.mocked(useChargers).mockReturnValue({
      data: chargers,
      isPending: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof useChargers>);
    mockReservations([]);
    mockReservedSlots([]);
    mockCreate();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("lists the chargers to choose from", () => {
    render(<ReservationForm />);

    expect(screen.getByRole("radio", { name: /Ładowarka A/ })).toBeChecked();
    expect(
      screen.getByRole("radio", { name: /Ładowarka B/ }),
    ).toBeInTheDocument();
  });

  it("starts the time list at the next half hour", () => {
    render(<ReservationForm />);

    expect(screen.getByLabelText("Godzina rozpoczęcia")).toHaveValue("10:30");
  });

  it("sends the selected charger, start time and duration", () => {
    render(<ReservationForm />);

    fireEvent.click(screen.getByRole("radio", { name: /Ładowarka B/ }));
    fireEvent.change(screen.getByLabelText("Godzina rozpoczęcia"), {
      target: { value: "14:00" },
    });
    fireEvent.click(screen.getByRole("radio", { name: "3 h" }));
    fireEvent.click(screen.getByRole("button", { name: "Zarezerwuj" }));

    expect(mutate).toHaveBeenCalledWith(
      {
        chargerId: 2,
        startsAt: new Date(2026, 11, 7, 14, 0).toISOString(),
        hours: 3,
      },
      expect.anything(),
    );
  });

  it("disables booking when the limit of active reservations is reached", () => {
    mockReservations([
      futureReservation(1),
      futureReservation(2),
      futureReservation(3),
    ]);

    render(<ReservationForm />);

    expect(screen.getByRole("button", { name: "Zarezerwuj" })).toBeDisabled();
  });

  it("shows a clear message when the slot is already taken", () => {
    mockCreate({
      isError: true,
      error: new ApiError(409, { code: "RESERVATION_OVERLAP" }),
    });

    render(<ReservationForm />);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Ta ładowarka jest już zajęta",
    );
  });

  it("blocks booking and explains why when the selected time is already taken", () => {
    mockReservedSlots([
      {
        startsAt: new Date(2026, 11, 7, 10, 0).toISOString(),
        endsAt: new Date(2026, 11, 7, 12, 0).toISOString(),
        isMine: false,
      },
    ]);

    render(<ReservationForm />);

    expect(screen.getByText(/nachodzi na zajęty czas/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Zarezerwuj" })).toBeDisabled();
  });

  it("allows booking right after a reserved slot ends", () => {
    mockReservedSlots([
      {
        startsAt: new Date(2026, 11, 7, 9, 0).toISOString(),
        endsAt: new Date(2026, 11, 7, 10, 30).toISOString(),
        isMine: false,
      },
    ]);

    render(<ReservationForm />);

    expect(screen.getByRole("button", { name: "Zarezerwuj" })).toBeEnabled();
  });

  it("moves the selected start time to the end of the new reservation", () => {
    mutate.mockImplementation((request, options) => {
      options.onSuccess({
        ...futureReservation(9),
        startsAt: request.startsAt,
        endsAt: new Date(2026, 11, 7, 13, 30).toISOString(),
      });
    });

    render(<ReservationForm />);
    fireEvent.click(screen.getByRole("radio", { name: "3 h" }));
    fireEvent.click(screen.getByRole("button", { name: "Zarezerwuj" }));

    expect(screen.getByLabelText("Godzina rozpoczęcia")).toHaveValue("13:30");
  });
});
