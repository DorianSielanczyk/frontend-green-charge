import { describe, expect, it } from "vitest";
import type { ReservedSlot } from "../types";
import { hasOverlap } from "./has-overlap";

const slots: ReservedSlot[] = [
  {
    startsAt: "2026-12-08T12:00:00Z",
    endsAt: "2026-12-08T14:00:00Z",
    isMine: false,
  },
];

describe("hasOverlap", () => {
  it("detects a range that starts inside a reserved slot", () => {
    expect(
      hasOverlap(
        new Date("2026-12-08T13:00:00Z"),
        new Date("2026-12-08T15:00:00Z"),
        slots,
      ),
    ).toBe(true);
  });

  it("detects a range that covers a reserved slot", () => {
    expect(
      hasOverlap(
        new Date("2026-12-08T11:00:00Z"),
        new Date("2026-12-08T15:00:00Z"),
        slots,
      ),
    ).toBe(true);
  });

  it("allows a range that starts when a reserved slot ends", () => {
    expect(
      hasOverlap(
        new Date("2026-12-08T14:00:00Z"),
        new Date("2026-12-08T15:00:00Z"),
        slots,
      ),
    ).toBe(false);
  });

  it("allows a range that ends when a reserved slot starts", () => {
    expect(
      hasOverlap(
        new Date("2026-12-08T10:00:00Z"),
        new Date("2026-12-08T12:00:00Z"),
        slots,
      ),
    ).toBe(false);
  });
});
