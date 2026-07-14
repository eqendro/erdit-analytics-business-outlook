import { formatCurrency, getServiceLabelById } from "@/lib/forecastFormatters";
import type { ForecastFormData } from "@/types/forecast";
import type { ForecastObservation, StartingMetrics } from "./types";

export function generateObservations(metrics: StartingMetrics, data: ForecastFormData): ForecastObservation[] {
  const observations: ForecastObservation[] = [];
  const recurring = metrics.recurringRevenuePercentage;
  observations.push(recurring >= 0.75
    ? { id: "recurring-quality", category: "Revenue quality", title: "Strong recurring revenue visibility", body: "A high proportion of recurring revenue provides greater visibility over the current revenue base.", tone: "positive", priority: 1 }
    : recurring >= 0.5
      ? { id: "recurring-quality", category: "Revenue quality", title: "Meaningful recurring revenue base", body: "Recurring revenue provides a useful base, although a material proportion of revenue remains non-recurring.", tone: "neutral", priority: 1 }
      : { id: "recurring-quality", category: "Revenue quality", title: "Forecast visibility may be more limited", body: "A lower recurring revenue share may make future performance more dependent on new sales and project activity.", tone: "attention", priority: 1 });

  const momentum = metrics.recurringRevenueMomentumPercentage;
  observations.push(momentum > 0.1
    ? { id: "mrr-momentum", category: "Run rate", title: "Positive recurring run-rate momentum", body: "Current annualised MRR is above the recurring revenue recorded during the last 12 months, suggesting recent growth in the contracted base.", tone: "positive", priority: 2 }
    : momentum < -0.1
      ? { id: "mrr-momentum", category: "Run rate", title: "Recurring run rate requires attention", body: "Current annualised MRR is below the last-12-month recurring revenue level, indicating potential contraction or customer movement.", tone: "attention", priority: 2 }
      : { id: "mrr-momentum", category: "Run rate", title: "Recurring run rate appears broadly stable", body: "Current annualised MRR is broadly aligned with recurring revenue recorded during the last 12 months.", tone: "neutral", priority: 2 });

  const concentration = metrics.topFiveConcentration;
  if (concentration === null) observations.push({ id: "concentration", category: "Customer base", title: "Customer concentration not provided", body: "No top-five customer concentration was provided, so no concentration-risk adjustment has been applied.", tone: "neutral", priority: 3 });
  else if (concentration > 0.6) observations.push({ id: "concentration", category: "Customer base", title: "Material customer concentration", body: "A large share of current MRR depends on the five largest customers. This increases forecast sensitivity and should be explored further.", tone: "attention", priority: 3 });
  else if (concentration > 0.4) observations.push({ id: "concentration", category: "Customer base", title: "Elevated concentration exposure", body: "The five largest customers represent a material share of MRR, increasing sensitivity to individual account movements.", tone: "attention", priority: 3 });
  else if (concentration >= 0.25) observations.push({ id: "concentration", category: "Customer base", title: "Moderate customer concentration", body: "The recurring base has some exposure to the five largest customers, reflected in the conservative scenario assumptions.", tone: "neutral", priority: 3 });
  else observations.push({ id: "concentration", category: "Customer base", title: "Relatively diversified recurring base", body: "Less than one quarter of current MRR is represented by the five largest customers.", tone: "positive", priority: 3 });

  const margin = metrics.ebitdaMargin;
  observations.push(margin >= 0.2
    ? { id: "margin", category: "Profitability", title: "Strong current operating margin", body: "The submitted figures indicate a strong current EBITDA margin before any illustrative scenario development.", tone: "positive", priority: 4 }
    : margin >= 0.1
      ? { id: "margin", category: "Profitability", title: "Healthy operating base", body: "The current EBITDA margin provides a positive operating base for the illustrative outlook.", tone: "positive", priority: 4 }
      : margin >= 0
        ? { id: "margin", category: "Profitability", title: "Margin development opportunity", body: "The scenario range illustrates how gradual margin development could affect operating profitability.", tone: "neutral", priority: 4 }
        : { id: "margin", category: "Profitability", title: "Current operating losses", body: "The submitted figures indicate a negative EBITDA margin. The model does not assume profitability unless scenario margin movement reaches it naturally.", tone: "attention", priority: 4 });

  const primary = getServiceLabelById(data.primaryRevenueSource);
  const focus = getServiceLabelById(data.strategicSalesFocus);
  observations.push(data.primaryRevenueSource !== data.strategicSalesFocus
    ? { id: "service-mix", category: "Commercial focus", title: "Strategic shift in sales focus", body: `Your current sales focus on ${focus} differs from ${primary}, the service generating the largest share of revenue, indicating a potential change in the revenue mix.`, tone: "neutral", priority: 5 }
    : { id: "service-mix", category: "Commercial focus", title: "Sales focus aligned with current revenue base", body: `Your strategic focus remains aligned with ${primary}, the service currently generating the largest share of revenue.`, tone: "neutral", priority: 5 });

  observations.push({ id: "customer-economics", category: "Customer economics", title: "Recurring revenue per customer", body: `The submitted figures imply average current MRR of approximately ${formatCurrency(metrics.averageMRRPerCustomer)} per recurring contracted customer.`, tone: "neutral", priority: 6 });
  return observations.sort((a, b) => a.priority - b.priority).slice(0, 5);
}
