export type DailySummary = {
  date: string;
  cleanEnergyPercentage: number;
  averageGenerationByFuel: Record<string, number>;
  intervalCount: number;
};
