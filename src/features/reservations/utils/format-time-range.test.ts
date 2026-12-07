import { describe, expect, it } from "vitest";
import { formatTimeRange } from "./format-time-range";

describe("formatTimeRange", () => {
  it("shows the date once when the range is within one day", () => {
    const result = formatTimeRange(
      "2026-12-08T13:00:00+00:00",
      "2026-12-08T16:00:00+00:00",
      "en-GB",
      "Europe/Warsaw",
    );

    expect(result).toMatch(/8 Dec/);
    expect(result.match(/Dec/g)).toHaveLength(1);
    expect(result).toMatch(/14:00/);
    expect(result).toMatch(/17:00/);
  });

  it("converts UTC to the given time zone", () => {
    const result = formatTimeRange(
      "2026-12-08T23:00:00+00:00",
      "2026-12-09T01:00:00+00:00",
      "en-GB",
      "Europe/Warsaw",
    );

    expect(result).toMatch(/9 Dec/);
    expect(result).toMatch(/00:00/);
    expect(result).toMatch(/02:00/);
  });
});
