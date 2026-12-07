import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DayTimeline } from "./day-timeline";

const day = new Date(2026, 11, 8);

describe("DayTimeline", () => {
  it("lists the segments of the day for screen readers", () => {
    render(
      <DayTimeline
        label="Tuesday"
        day={day}
        emptyLabel="Free all day"
        segments={[
          {
            id: "a",
            start: new Date(2026, 11, 8, 6),
            end: new Date(2026, 11, 8, 12),
            variant: "busy",
            label: "Busy 06:00–12:00",
          },
        ]}
      />,
    );

    expect(screen.getByRole("list", { name: "Tuesday" })).toBeInTheDocument();
    expect(screen.getByRole("listitem")).toHaveTextContent("Busy 06:00–12:00");
  });

  it("places a segment by its share of the day", () => {
    render(
      <DayTimeline
        label="Tuesday"
        day={day}
        emptyLabel="Free all day"
        segments={[
          {
            id: "a",
            start: new Date(2026, 11, 8, 6),
            end: new Date(2026, 11, 8, 12),
            variant: "busy",
            label: "Busy",
          },
        ]}
      />,
    );

    const segment = screen.getByRole("listitem");
    expect(segment.style.getPropertyValue("--start")).toBe("25");
    expect(segment.style.getPropertyValue("--size")).toBe("25");
  });

  it("skips segments from other days and shows the empty label", () => {
    render(
      <DayTimeline
        label="Tuesday"
        day={day}
        emptyLabel="Free all day"
        segments={[
          {
            id: "a",
            start: new Date(2026, 11, 9, 6),
            end: new Date(2026, 11, 9, 8),
            variant: "busy",
            label: "Busy",
          },
        ]}
      />,
    );

    expect(screen.getByRole("listitem")).toHaveTextContent("Free all day");
  });
});
