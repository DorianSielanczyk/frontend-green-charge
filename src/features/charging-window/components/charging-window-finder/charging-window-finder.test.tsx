import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/shared/lib/api-client";
import { useBestChargingWindow } from "../../api/get-best-charging-window";
import type { ChargingWindow } from "../../types";
import { ChargingWindowFinder } from "./charging-window-finder";

vi.mock("../../api/get-best-charging-window", () => ({
  useBestChargingWindow: vi.fn(),
}));

const mockedUseBestChargingWindow = vi.mocked(useBestChargingWindow);

function mockQuery(state: {
  data?: ChargingWindow;
  error?: Error | null;
  isFetching?: boolean;
}) {
  mockedUseBestChargingWindow.mockReturnValue({
    data: undefined,
    error: null,
    isFetching: false,
    ...state,
  } as ReturnType<typeof useBestChargingWindow>);
}

const result: ChargingWindow = {
  from: "2026-12-08T13:00:00+00:00",
  to: "2026-12-08T16:00:00+00:00",
  cleanEnergyPercentage: 72.35,
};

describe("ChargingWindowFinder", () => {
  beforeEach(() => {
    mockedUseBestChargingWindow.mockReset();
  });

  it("does not search before the form is submitted", () => {
    mockQuery({});

    render(<ChargingWindowFinder />);

    expect(mockedUseBestChargingWindow).toHaveBeenLastCalledWith(null);
  });

  it("offers six duration options with 1 hour selected by default", () => {
    mockQuery({});

    render(<ChargingWindowFinder />);

    expect(screen.getAllByRole("radio")).toHaveLength(6);
    expect(screen.getByRole("radio", { name: "1 h" })).toBeChecked();
  });

  it("searches for the selected duration after submit", () => {
    mockQuery({});

    render(<ChargingWindowFinder />);
    fireEvent.click(screen.getByRole("radio", { name: "4 h" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Znajdź najlepsze okno" }),
    );

    expect(mockedUseBestChargingWindow).toHaveBeenLastCalledWith(4);
  });

  it("shows the result with the clean energy share", () => {
    mockQuery({ data: result });

    render(<ChargingWindowFinder />);

    expect(
      screen.getByRole("heading", { name: "Najlepsze okno ładowania" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("72,4%")).not.toHaveLength(0);
  });

  it("shows a dedicated message when no window was found", () => {
    mockQuery({ error: new ApiError(404, { code: "NO_CHARGING_WINDOW" }) });

    render(<ChargingWindowFinder />);

    expect(screen.getByText(/nie ma okna o tej długości/)).toBeInTheDocument();
  });

  it("shows a generic upstream message for UPSTREAM errors", () => {
    mockQuery({ error: new ApiError(502, { code: "UPSTREAM_UNAVAILABLE" }) });

    render(<ChargingWindowFinder />);

    expect(screen.getByText(/chwilowo niedostępny/)).toBeInTheDocument();
  });
});
