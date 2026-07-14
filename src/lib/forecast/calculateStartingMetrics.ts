import type { ForecastFormData } from "@/types/forecast";
import type { StartingMetrics } from "./types";

function finite(value: number, fallback = 0) {
  return Number.isFinite(value) ? value : fallback;
}

export function calculateStartingMetrics(data: ForecastFormData): StartingMetrics {
  const totalRevenue = Math.max(0, finite(data.totalRevenue ?? 0));
  const recurringRevenue = Math.max(0, Math.min(totalRevenue, finite(data.recurringRevenue ?? 0)));
  const currentMRR = Math.max(0, finite(data.currentMRR ?? 0));
  const recurringCustomers = Math.max(1, Math.round(finite(data.recurringCustomers ?? 1, 1)));
  const grossProfitMargin = Math.min(1, Math.max(0, finite((data.grossProfitMargin ?? 0) / 100)));
  const ebitdaMargin = Math.min(0.6, Math.max(-0.5, finite((data.ebitdaMargin ?? 0) / 100)));
  const annualDepreciation = data.depreciationUnknown || data.annualDepreciation === null ? null : Math.max(0, finite(data.annualDepreciation));
  const annualisedMRR = currentMRR * 12;
  const currentEBITDA = totalRevenue * ebitdaMargin;
  return {
    totalRevenue,
    recurringRevenue,
    recurringRevenuePercentage: totalRevenue > 0 ? recurringRevenue / totalRevenue : 0,
    currentMRR,
    annualisedMRR,
    recurringRevenueMomentumPercentage: recurringRevenue > 0 ? annualisedMRR / recurringRevenue - 1 : 0,
    recurringCustomers,
    averageMRRPerCustomer: currentMRR / recurringCustomers,
    topFiveConcentration: data.concentrationUnknown || data.topFiveConcentration === null ? null : Math.min(1, Math.max(0, data.topFiveConcentration / 100)),
    grossProfitMargin,
    ebitdaMargin,
    annualDepreciation,
    currentGrossProfit: totalRevenue * grossProfitMargin,
    currentEBITDA,
    currentEBIT: annualDepreciation === null ? null : currentEBITDA - annualDepreciation,
  };
}
