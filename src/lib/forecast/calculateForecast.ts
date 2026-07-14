import { forecastBoundaries, scenarioAssumptions } from "@/config/forecastAssumptions";
import type { ForecastFormData } from "@/types/forecast";
import { calculateStartingMetrics } from "./calculateStartingMetrics";
import { generateObservations } from "./generateObservations";
import type { ForecastResult, ForecastScenario, ScenarioName, StartingMetrics } from "./types";

const scenarioNames: ScenarioName[] = ["conservative", "expected", "upside"];
const clamp = (value: number, minimum: number, maximum: number) => Math.min(maximum, Math.max(minimum, value));

function concentrationAdjustment(name: ScenarioName, concentration: number | null, year: number) {
  if (concentration === null || name === "upside" || year > 2 || concentration < 0.25) return 0;
  if (concentration <= 0.4) return name === "conservative" ? -0.01 : 0;
  if (concentration <= 0.6) return name === "conservative" ? -0.03 : year === 1 ? -0.01 : 0;
  if (name === "conservative") return year === 1 ? -0.06 : -0.04;
  return year === 1 ? -0.02 : -0.01;
}

function calculateScenario(name: ScenarioName, metrics: StartingMetrics): ForecastScenario {
  const assumptions = scenarioAssumptions[name];
  const momentumAdjustment = clamp(metrics.recurringRevenueMomentumPercentage * assumptions.momentumShare, -assumptions.momentumCap, assumptions.momentumCap);
  let revenue = metrics.totalRevenue;
  let recurringRevenue = Math.min(metrics.annualisedMRR, revenue);
  let depreciation = metrics.annualDepreciation;
  const years = assumptions.annualRevenueGrowth.map((baseGrowth, index) => {
    const year = index + 1;
    const momentum = year === 1 ? momentumAdjustment : year === 2 ? momentumAdjustment * 0.5 : 0;
    const revenueGrowthRate = baseGrowth + momentum + concentrationAdjustment(name, metrics.topFiveConcentration, year);
    revenue = Math.max(0, revenue * (1 + revenueGrowthRate));
    recurringRevenue = Math.min(revenue, Math.max(0, recurringRevenue * (1 + revenueGrowthRate + assumptions.recurringGrowthPremium)));
    const grossProfitMargin = clamp(metrics.grossProfitMargin + assumptions.grossMarginMovement * (year / 5), forecastBoundaries.grossProfitMargin.minimum, forecastBoundaries.grossProfitMargin.maximum);
    const ebitdaMargin = clamp(metrics.ebitdaMargin + assumptions.ebitdaMarginMovement * (year / 5), forecastBoundaries.ebitdaMargin.minimum, forecastBoundaries.ebitdaMargin.maximum);
    const ebitda = revenue * ebitdaMargin;
    if (depreciation !== null) depreciation = Math.max(0, depreciation * (1 + revenueGrowthRate * 0.5));
    return {
      year,
      revenueGrowthRate,
      revenue,
      recurringRevenue,
      recurringRevenuePercentage: revenue > 0 ? recurringRevenue / revenue : 0,
      grossProfitMargin,
      grossProfit: revenue * grossProfitMargin,
      ebitdaMargin,
      ebitda,
      depreciation,
      ebit: depreciation === null ? null : ebitda - depreciation,
      indicativeOperatingCashGeneration: ebitda * assumptions.cashConversionFactor,
    };
  });
  return { name, label: assumptions.label, description: assumptions.description, years };
}

export function calculateForecast(data: ForecastFormData): ForecastResult {
  const startingMetrics = calculateStartingMetrics(data);
  const scenarios = Object.fromEntries(scenarioNames.map((name) => [name, calculateScenario(name, startingMetrics)])) as Record<ScenarioName, ForecastScenario>;
  return { startingMetrics, scenarios, observations: generateObservations(startingMetrics, data) };
}
