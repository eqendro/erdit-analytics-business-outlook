import { formatCurrency, formatPercentage } from "@/lib/forecastFormatters";
import type { ForecastScenario, StartingMetrics } from "@/lib/forecast/types";

type Row = { label: string; current: string; years: string[]; className?: string };

export function ForecastTable({ scenario, starting }: { scenario: ForecastScenario; starting: StartingMetrics }) {
  const years = scenario.years;
  const currency = (values: number[]) => values.map(formatCurrency);
  const percentages = (values: number[]) => values.map((value) => formatPercentage(value * 100, 1));
  const rows: Row[] = [
    { label: "Revenue", current: formatCurrency(starting.totalRevenue), years: currency(years.map((year) => year.revenue)) },
    { label: "Revenue growth", current: "—", years: percentages(years.map((year) => year.revenueGrowthRate)), className: "percentage-row" },
    { label: "Recurring revenue", current: formatCurrency(starting.recurringRevenue), years: currency(years.map((year) => year.recurringRevenue)) },
    { label: "Recurring revenue percentage", current: formatPercentage(starting.recurringRevenuePercentage * 100, 1), years: percentages(years.map((year) => year.recurringRevenuePercentage)), className: "percentage-row" },
    { label: "Gross profit", current: formatCurrency(starting.currentGrossProfit), years: currency(years.map((year) => year.grossProfit)) },
    { label: "Gross profit margin", current: formatPercentage(starting.grossProfitMargin * 100, 1), years: percentages(years.map((year) => year.grossProfitMargin)), className: "percentage-row" },
    { label: "EBITDA", current: formatCurrency(starting.currentEBITDA), years: currency(years.map((year) => year.ebitda)) },
    { label: "EBITDA margin", current: formatPercentage(starting.ebitdaMargin * 100, 1), years: percentages(years.map((year) => year.ebitdaMargin)), className: "percentage-row" },
    ...(starting.annualDepreciation === null ? [] : [
      { label: "Depreciation", current: formatCurrency(starting.annualDepreciation), years: years.map((year) => formatCurrency(year.depreciation)) },
      { label: "EBIT", current: formatCurrency(starting.currentEBIT), years: years.map((year) => formatCurrency(year.ebit)) },
    ]),
    { label: "Indicative operating cash generation", current: "—", years: currency(years.map((year) => year.indicativeOperatingCashGeneration)), className: "cash-row" },
  ];
  return <section className="forecast-table-section"><div className="section-heading"><p>Forecast detail</p><h3>{scenario.label} scenario by year</h3></div><p className="table-scroll-hint">Scroll horizontally to view all years</p><div className="table-scroll" tabIndex={0}><table><thead><tr><th>Metric</th><th className="current-column">Current</th>{years.map((year) => <th key={year.year} className={year.year === 5 ? "year-five-column" : ""}>Year {year.year}</th>)}</tr></thead><tbody>{rows.map((row) => <tr key={row.label} className={row.className}><th>{row.label}</th><td className="current-column">{row.current}</td>{row.years.map((value,index) => <td className={index === 4 ? "year-five-column" : ""} key={index}>{value}</td>)}</tr>)}</tbody></table></div></section>;
}
