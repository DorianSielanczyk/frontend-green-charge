const CLEAN_FUELS = new Set(["biomass", "nuclear", "hydro", "wind", "solar"]);

export function isCleanFuel(fuel: string): boolean {
  return CLEAN_FUELS.has(fuel.toLowerCase());
}

export type FuelShare = {
  fuel: string;
  percentage: number;
  isClean: boolean;
};

export function toSortedFuelShares(
  averages: Record<string, number>,
): FuelShare[] {
  return Object.entries(averages)
    .map(([fuel, percentage]) => ({
      fuel,
      percentage,
      isClean: isCleanFuel(fuel),
    }))
    .filter((share) => share.percentage > 0)
    .sort(
      (a, b) =>
        Number(b.isClean) - Number(a.isClean) || b.percentage - a.percentage,
    );
}
