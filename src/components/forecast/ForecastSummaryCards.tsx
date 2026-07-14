import { formatCurrency, formatPercentage } from "@/lib/forecastFormatters";
import type { ForecastScenario, StartingMetrics } from "@/lib/forecast/types";

export function ForecastSummaryCards({ scenario, starting }: { scenario: ForecastScenario; starting: StartingMetrics }) {
  const yearFive = scenario.years[4];
  const cash = scenario.years.reduce((total, year) => total + year.indicativeOperatingCashGeneration, 0);
  const cagr = starting.totalRevenue > 0 ? Math.pow(yearFive.revenue / starting.totalRevenue, 1 / 5) - 1 : 0;
  const cards = [
    ["Year 5 revenue", formatCurrency(yearFive.revenue)],
    ["Year 5 recurring revenue", formatCurrency(yearFive.recurringRevenue)],
    ["Year 5 EBITDA", formatCurrency(yearFive.ebitda)],
    ["Year 5 EBITDA margin", formatPercentage(yearFive.ebitdaMargin * 100, 1)],
    ["Cumulative indicative operating cash generation", formatCurrency(cash)],
    ["Illustrative five-year revenue CAGR", formatPercentage(cagr * 100, 1)],
  ];
  return <div className="forecast-summary-cards">{cards.map(([label, value], index) => <article key={label} className={index === 0 ? "summary-card summary-card--lead" : "summary-card"}><span>{label}</span><strong>{value}</strong></article>)}</div>;
}
