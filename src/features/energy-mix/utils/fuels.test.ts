import { describe, expect, it } from "vitest";
import { isCleanFuel, toSortedFuelShares } from "./fuels";

describe("isCleanFuel", () => {
  it.each(["biomass", "nuclear", "hydro", "wind", "solar"])(
    "treats %s as clean",
    (fuel) => {
      expect(isCleanFuel(fuel)).toBe(true);
    },
  );

  it.each(["gas", "coal", "imports", "other"])(
    "treats %s as not clean",
    (fuel) => {
      expect(isCleanFuel(fuel)).toBe(false);
    },
  );

  it("ignores letter case", () => {
    expect(isCleanFuel("Wind")).toBe(true);
  });
});

describe("toSortedFuelShares", () => {
  it("puts clean fuels first, each group sorted by share descending", () => {
    const result = toSortedFuelShares({
      gas: 30,
      wind: 25,
      coal: 5,
      nuclear: 15,
      solar: 10,
    });

    expect(result.map((share) => share.fuel)).toEqual([
      "wind",
      "nuclear",
      "solar",
      "gas",
      "coal",
    ]);
  });

  it("skips fuels with a zero share", () => {
    const result = toSortedFuelShares({ wind: 40, coal: 0 });

    expect(result).toEqual([{ fuel: "wind", percentage: 40, isClean: true }]);
  });
});
