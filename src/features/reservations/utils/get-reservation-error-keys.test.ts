import { describe, expect, it } from "vitest";
import { ApiError } from "@/shared/lib/api-client";
import { getReservationErrorKey } from "./get-reservation-error-key";

describe("getReservationErrorKey", () => {
  it("maps reservation error codes to reservation messages", () => {
    const error = new ApiError(409, { code: "RESERVATION_OVERLAP" });

    expect(getReservationErrorKey(error)).toBe("reservations.errors.overlap");
  });

  it("falls back to the shared mapping for other errors", () => {
    const error = new ApiError(429, { code: "RATE_LIMITED" });

    expect(getReservationErrorKey(error)).toBe("errors.rateLimited");
  });

  it("falls back to the network message for non API errors", () => {
    expect(getReservationErrorKey(new TypeError("Failed to fetch"))).toBe(
      "errors.network",
    );
  });
});
