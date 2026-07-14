export type ScenarioName = "conservative" | "expected" | "upside";

export type StartingMetrics = {
  totalRevenue: number;
  recurringRevenue: number;
  recurringRevenuePercentage: number;
  currentMRR: number;
  annualisedMRR: number;
  recurringRevenueMomentumPercentage: number;
  recurringCustomers: number;
  averageMRRPerCustomer: number;
  topFiveConcentration: number | null;
  grossProfitMargin: number;
  ebitdaMargin: number;
  annualDepreciation: number | null;
  currentGrossProfit: number;
  currentEBITDA: number;
  currentEBIT: number | null;
};

export type ForecastYear = {
  year: number;
  revenueGrowthRate: number;
  revenue: number;
  recurringRevenue: number;
  recurringRevenuePercentage: number;
  grossProfitMargin: number;
  grossProfit: number;
  ebitdaMargin: number;
  ebitda: number;
  depreciation: number | null;
  ebit: number | null;
  indicativeOperatingCashGeneration: number;
};

export type ForecastScenario = {
  name: ScenarioName;
  label: string;
  description: string;
  years: ForecastYear[];
};

export type ForecastObservation = {
  id: string;
  category: string;
  title: string;
  body: string;
  tone: "positive" | "neutral" | "attention";
  priority: number;
};

export type ForecastResult = {
  startingMetrics: StartingMetrics;
  scenarios: Record<ScenarioName, ForecastScenario>;
  observations: ForecastObservation[];
};
