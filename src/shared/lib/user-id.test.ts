import { describe, expect, it } from "vitest";
import { getUserId, userIdHeader } from "./user-id";

describe("getUserId", () => {
  it("creates an id on first use and stores it", () => {
    const userId = getUserId();

    expect(userId).not.toBe("");
    expect(localStorage.getItem("userId")).toBe(userId);
  });

  it("returns the same id on later calls", () => {
    expect(getUserId()).toBe(getUserId());
  });

  it("reuses an id that is already stored", () => {
    localStorage.setItem("userId", "existing-id");

    expect(getUserId()).toBe("existing-id");
  });
});

describe("userIdHeader", () => {
  it("returns the X-User-Id header with the current id", () => {
    localStorage.setItem("userId", "abc");

    expect(userIdHeader()).toEqual({ "X-User-Id": "abc" });
  });
});
