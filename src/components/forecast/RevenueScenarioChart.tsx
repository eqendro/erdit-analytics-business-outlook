import { formatCurrency } from "@/lib/forecastFormatters";
import type { ForecastResult, ScenarioName } from "@/lib/forecast/types";

const names: ScenarioName[] = ["conservative", "expected", "upside"];
const colors: Record<ScenarioName, string> = { conservative: "var(--color-chart-tertiary)", expected: "var(--color-chart-primary)", upside: "var(--color-chart-secondary)" };

export function RevenueScenarioChart({ result, selected }: { result: ForecastResult; selected: ScenarioName }) {
  const series = names.map((name) => [result.startingMetrics.totalRevenue, ...result.scenarios[name].years.map((year) => year.revenue)]);
  const maximum = Math.max(...series.flat(), 1) * 1.08;
  const x = (index: number) => 72 + index * 94;
  const y = (value: number) => 288 - (value / maximum) * 238;
  const ticks = [0, maximum / 2, maximum];
  return <section className="result-visual"><div className="visual-heading"><div><p>Scenario comparison</p><h3>Revenue outlook by scenario</h3></div><div className="chart-legend" aria-hidden="true">{names.map((name) => <span key={name}><i style={{ background: colors[name] }} />{result.scenarios[name].label}</span>)}</div></div><div className="chart-wrap"><svg viewBox="0 0 620 340" role="img" aria-labelledby="revenue-chart-title revenue-chart-desc"><title id="revenue-chart-title">Revenue outlook by scenario</title><desc id="revenue-chart-desc">Revenue projections from current revenue through Year 5 for Conservative, Expected and Upside scenarios. The selected scenario is {result.scenarios[selected].label}.</desc>{ticks.map((tick) => <g key={tick}><line x1="72" x2="542" y1={y(tick)} y2={y(tick)} className="result-gridline" /><text x="64" y={y(tick) + 4} textAnchor="end">{formatCurrency(tick).replace("£", "£")}</text></g>)}{["Current","Year 1","Year 2","Year 3","Year 4","Year 5"].map((label,index) => <text key={label} x={x(index)} y="322" textAnchor="middle">{label}</text>)}{names.map((name, seriesIndex) => { const values = series[seriesIndex]; const points = values.map((value,index) => `${x(index)},${y(value)}`).join(" "); const active = name === selected; return <g key={name} className={active ? "chart-series chart-series--active" : "chart-series"}><polyline points={points} style={{ stroke: colors[name] }} />{values.map((value,index) => <circle key={index} cx={x(index)} cy={y(value)} r={active ? 4.5 : 3} style={{ stroke: colors[name] }}><title>{result.scenarios[name].label}, {index === 0 ? "Current" : `Year ${index}`}: {formatCurrency(value)}</title></circle>)}</g>; })}</svg></div></section>;
}
