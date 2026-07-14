import { Container } from "./Container";
import { activeBrand } from "@/config/appBrand";

export function MetricStrip() {
  return <Container><section className="metric-strip" aria-label="Outlook summary">{activeBrand.metrics.map((metric) => <div className="metric" key={metric.value}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</section></Container>;
}
