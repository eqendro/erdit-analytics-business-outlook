import { formatCurrency, formatPercentage } from "@/lib/forecastFormatters";
import type { ForecastScenario, StartingMetrics } from "@/lib/forecast/types";

export function ProfitabilityVisual({ scenario, starting }: { scenario: ForecastScenario; starting: StartingMetrics }) {
  const values = [starting.currentEBITDA, ...scenario.years.map((year) => year.ebitda)];
  const margins = [starting.ebitdaMargin, ...scenario.years.map((year) => year.ebitdaMargin)];
  const maximum = Math.max(...values.map(Math.abs), 1);
  return <section className="result-visual profitability-visual"><div className="visual-heading"><div><p>{scenario.label} scenario</p><h3>EBITDA development</h3></div></div><div className="profit-columns">{values.map((value,index) => <div className="profit-column" key={index}><div className="profit-value"><strong>{formatCurrency(value)}</strong><span>{formatPercentage(margins[index] * 100, 1)}</span></div><div className="profit-track"><i style={{ height: `${Math.max(4, Math.abs(value) / maximum * 100)}%` }} className={value < 0 ? "profit-negative" : ""} /></div><small>{index === 0 ? "Current" : `Year ${index}`}</small></div>)}</div><p className="visual-note">Bars show EBITDA value; percentages show EBITDA margin.</p></section>;
}
