import { describe, expect, it } from "vitest";
import { ApiError } from "./api-client";
import { getApiErrorKey } from "./get-api-error-key";

describe("getApiErrorKey", () => {
  it.each([
    ["RATE_LIMITED", 429, "errors.rateLimited"],
    ["UPSTREAM_UNAVAILABLE", 502, "errors.upstream"],
    ["UPSTREAM_INVALID_RESPONSE", 502, "errors.upstream"],
    ["SOMETHING_ELSE", 500, "errors.server"],
    ["VALIDATION_ERROR", 400, "errors.generic"],
  ])("maps %s (%i) to %s", (code, status, expected) => {
    expect(getApiErrorKey(new ApiError(status, { code }))).toBe(expected);
  });

  it("treats non-API errors as network errors", () => {
    expect(getApiErrorKey(new TypeError("Failed to fetch"))).toBe(
      "errors.network",
    );
  });
});
