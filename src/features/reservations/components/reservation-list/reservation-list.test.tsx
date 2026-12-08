import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/shared/lib/api-client";
import { useCancelReservation } from "../../api/cancel-reservation";
import { useReservations } from "../../api/get-reservations";
import type { Reservation } from "../../types";
import { ReservationList } from "./reservation-list";

vi.mock("../../api/get-reservations", () => ({ useReservations: vi.fn() }));
vi.mock("../../api/cancel-reservation", () => ({
  useCancelReservation: vi.fn(),
}));

const mockedUseReservations = vi.mocked(useReservations);
const mockedUseCancelReservation = vi.mocked(useCancelReservation);
const mutate = vi.fn();

function mockReservations(state: {
  data?: Reservation[];
  isPending?: boolean;
  isError?: boolean;
  error?: Error | null;
}) {
  mockedUseReservations.mockReturnValue({
    data: undefined,
    isPending: false,
    isError: false,
    error: null,
    ...state,
  } as ReturnType<typeof useReservations>);
}

function mockCancel(
  state: {
    isPending?: boolean;
    isError?: boolean;
    error?: Error | null;
    variables?: number;
  } = {},
) {
  mockedUseCancelReservation.mockReturnValue({
    mutate,
    isPending: false,
    isError: false,
    error: null,
    variables: undefined,
    ...state,
  } as unknown as ReturnType<typeof useCancelReservation>);
}

const reservations: Reservation[] = [
  {
    id: 1,
    chargerId: 10,
    chargerName: "Ładowarka A",
    chargerLocation: "Parking P1",
    startsAt: "2026-12-08T13:00:00+00:00",
    endsAt: "2026-12-08T16:00:00+00:00",
  },
  {
    id: 2,
    chargerId: 11,
    chargerName: "Ładowarka B",
    chargerLocation: "Parking P2",
    startsAt: "2026-12-09T08:00:00+00:00",
    endsAt: "2026-12-09T09:00:00+00:00",
  },
];

describe("ReservationList", () => {
  beforeEach(() => {
    vi.useFakeTimers({
      now: new Date("2026-12-08T10:00:00Z"),
      toFake: ["Date"],
    });
    mockedUseReservations.mockReset();
    mutate.mockReset();
    mockCancel();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows a loading message", () => {
    mockReservations({ isPending: true });

    render(<ReservationList />);

    expect(screen.getByRole("status")).toHaveTextContent("Ładowanie…");
  });

  it("shows an empty state when there are no reservations", () => {
    mockReservations({ data: [] });

    render(<ReservationList />);

    expect(
      screen.getByText("Nie masz jeszcze żadnych rezerwacji."),
    ).toBeInTheDocument();
  });

  it("renders one item per reservation", () => {
    mockReservations({ data: reservations });

    render(<ReservationList />);

    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(
      screen.getByRole("heading", { name: "Ładowarka A" }),
    ).toBeInTheDocument();
  });

  it("cancels the clicked reservation", () => {
    mockReservations({ data: reservations });

    render(<ReservationList />);
    fireEvent.click(screen.getByRole("button", { name: /Ładowarka B/ }));

    expect(mutate).toHaveBeenCalledWith(2);
  });

  it("disables only the reservation that is being cancelled", () => {
    mockReservations({ data: reservations });
    mockCancel({ isPending: true, variables: 1 });

    render(<ReservationList />);

    expect(screen.getByRole("button", { name: /Ładowarka A/ })).toBeDisabled();
    expect(screen.getByRole("button", { name: /Ładowarka B/ })).toBeEnabled();
  });

  it("shows an error when cancelling fails", () => {
    mockReservations({ data: reservations });
    mockCancel({
      isError: true,
      error: new ApiError(429, { code: "RATE_LIMITED" }),
    });

    render(<ReservationList />);

    expect(screen.getByRole("alert")).toHaveTextContent("Za dużo zapytań");
  });

  it("hides reservations that have already ended", () => {
    mockReservations({
      data: [
        {
          id: 3,
          chargerId: 12,
          chargerName: "Ładowarka C",
          chargerLocation: "Parking P3",
          startsAt: "2026-12-07T08:00:00+00:00",
          endsAt: "2026-12-07T09:00:00+00:00",
        },
        ...reservations,
      ],
    });

    render(<ReservationList />);

    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(screen.queryByText("Ładowarka C")).not.toBeInTheDocument();
    expect(screen.getByText(/Aktywne teraz: 2/)).toBeInTheDocument();
  });
});
