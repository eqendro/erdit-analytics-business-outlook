import type { ScenarioName } from "@/lib/forecast/types";

type ScenarioAssumptions = {
  label: string;
  description: string;
  annualRevenueGrowth: [number, number, number, number, number];
  momentumShare: number;
  momentumCap: number;
  recurringGrowthPremium: number;
  grossMarginMovement: number;
  ebitdaMarginMovement: number;
  cashConversionFactor: number;
};

export const scenarioAssumptions: Record<ScenarioName, ScenarioAssumptions> = {
  conservative: {
    label: "Conservative",
    description: "Lower-growth and greater-risk sensitivity",
    annualRevenueGrowth: [0.02, 0.02, 0.02, 0.02, 0.02],
    momentumShare: 0.1,
    momentumCap: 0.02,
    recurringGrowthPremium: 0.01,
    grossMarginMovement: -0.01,
    ebitdaMarginMovement: 0,
    cashConversionFactor: 0.65,
  },
  expected: {
    label: "Expected",
    description: "Balanced illustrative operating case",
    annualRevenueGrowth: [0.07, 0.07, 0.06, 0.06, 0.05],
    momentumShare: 0.25,
    momentumCap: 0.04,
    recurringGrowthPremium: 0.02,
    grossMarginMovement: 0.015,
    ebitdaMarginMovement: 0.02,
    cashConversionFactor: 0.75,
  },
  upside: {
    label: "Upside",
    description: "Stronger execution and margin development",
    annualRevenueGrowth: [0.12, 0.11, 0.1, 0.09, 0.08],
    momentumShare: 0.35,
    momentumCap: 0.05,
    recurringGrowthPremium: 0.03,
    grossMarginMovement: 0.03,
    ebitdaMarginMovement: 0.04,
    cashConversionFactor: 0.82,
  },
};

export const forecastBoundaries = {
  grossProfitMargin: { minimum: 0.05, maximum: 0.85 },
  ebitdaMargin: { minimum: -0.5, maximum: 0.4 },
};
