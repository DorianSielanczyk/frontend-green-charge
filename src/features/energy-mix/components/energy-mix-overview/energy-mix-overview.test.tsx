import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useDailySummaries } from "../../api/get-daily-summaries";
import type { DailySummary } from "../../types";
import { EnergyMixOverview } from "./energy-mix-overview";

vi.mock("../../api/get-daily-summaries", () => ({
  useDailySummaries: vi.fn(),
}));

const mockedUseDailySummaries = vi.mocked(useDailySummaries);

function mockQuery(state: {
  data?: DailySummary[];
  isPending?: boolean;
  isError?: boolean;
}) {
  mockedUseDailySummaries.mockReturnValue({
    data: undefined,
    isPending: false,
    isError: false,
    ...state,
  } as ReturnType<typeof useDailySummaries>);
}

const summaries: DailySummary[] = [
  {
    date: "2026-12-07",
    cleanEnergyPercentage: 41.2,
    averageGenerationByFuel: { gas: 58.8, wind: 41.2 },
    intervalCount: 48,
  },
  {
    date: "2026-12-08",
    cleanEnergyPercentage: 63.5,
    averageGenerationByFuel: { gas: 36.5, wind: 63.5 },
    intervalCount: 48,
  },
  {
    date: "2026-12-09",
    cleanEnergyPercentage: 55,
    averageGenerationByFuel: { gas: 45, wind: 55 },
    intervalCount: 48,
  },
];

describe("EnergyMixOverview", () => {
  beforeEach(() => {
    mockedUseDailySummaries.mockReset();
  });

  it("pokazuje komunikat ładowania", () => {
    mockQuery({ isPending: true });

    render(<EnergyMixOverview />);

    expect(screen.getByRole("status")).toHaveTextContent("Ładowanie…");
  });

  it("pokazuje komunikat błędu", () => {
    mockQuery({ isError: true });

    render(<EnergyMixOverview />);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Nie udało się pobrać danych",
    );
  });

  it("pokazuje kartę dla każdego dnia", () => {
    mockQuery({ data: summaries });

    render(<EnergyMixOverview />);

    expect(screen.getAllByRole("article")).toHaveLength(3);
  });

  it("oznacza najczystszy dzień tylko na jednej karcie", () => {
    mockQuery({ data: summaries });

    render(<EnergyMixOverview />);

    expect(screen.getAllByText("Najczystszy dzień")).toHaveLength(1);
    const cleanestCard = screen
      .getByRole("heading", { name: /8 grudnia/i })
      .closest("article");
    expect(cleanestCard).not.toBeNull();
    expect(
      within(cleanestCard!).getByText("Najczystszy dzień"),
    ).toBeInTheDocument();
  });
});
