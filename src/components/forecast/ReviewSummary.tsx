import { formatCurrency, formatPercentage, getServiceLabelById, groupSelectedServicesByCategory } from "@/lib/forecastFormatters";
import type { ForecastFormData } from "@/types/forecast";

function ReviewGroup({ title, step, onEdit, children }: { title: string; step: number; onEdit: (step: number) => void; children: React.ReactNode }) {
  return <section className="review-group"><div className="review-group-heading"><h4>{title}<span className="analyst-tick" aria-hidden="true">✓</span></h4><button type="button" onClick={() => onEdit(step)}><span className="edit-pencil" aria-hidden="true">∕</span>Edit<span className="sr-only"> {title}</span></button></div>{children}</section>;
}

function ReviewRow({ label, value, highlight = false, important = false, annotation }: { label: string; value: string; highlight?: boolean; important?: boolean; annotation?: string }) {
  return <div className={`${highlight ? "review-row review-row--derived" : "review-row"}${important ? " review-row--important" : ""}`}><span>{label}{highlight && <><small className="analyst-note" aria-hidden="true">{annotation ?? "derived"}</small><span className="sr-only">Derived indicator.</span></>}</span><strong>{value}</strong>{label === "Annualised current MRR" && <span className="run-rate-note analyst-note" aria-hidden="true">run-rate view</span>}</div>;
}

export function ReviewSummary({ data, onEdit, onComplete }: { data: ForecastFormData; onEdit: (step: number) => void; onComplete: () => void }) {
  const recurringPercentage = data.totalRevenue && data.recurringRevenue !== null ? (data.recurringRevenue / data.totalRevenue) * 100 : null;
  const groupedServices = groupSelectedServicesByCategory(data.selectedServices);
  return <div className="review-summary">
    <ReviewGroup title="Revenue and customers" step={0} onEdit={onEdit}><div className="review-grid"><ReviewRow label="Total revenue" value={formatCurrency(data.totalRevenue)} important /><ReviewRow label="Total recurring revenue" value={formatCurrency(data.recurringRevenue)} important /><ReviewRow label="Current contracted MRR" value={formatCurrency(data.currentMRR)} important /><ReviewRow label="Recurring contracted customers" value={data.recurringCustomers?.toLocaleString("en-GB") ?? "Not provided"} /><ReviewRow label="Top-five customer concentration" value={data.concentrationUnknown ? "Not sure" : formatPercentage(data.topFiveConcentration)} /><ReviewRow label="Recurring revenue percentage" value={formatPercentage(recurringPercentage, 1)} highlight annotation="calculated" /><ReviewRow label="Annualised current MRR" value={formatCurrency(data.currentMRR === null ? null : data.currentMRR * 12)} highlight important annotation="annualised" /></div></ReviewGroup>
    <ReviewGroup title="Services and sector focus" step={1} onEdit={onEdit}><div className="review-services">{groupedServices.map((category) => <div key={category.id}><h5>{category.label}</h5><ul>{category.services.map((service) => <li key={service.id}>{service.label}</li>)}</ul></div>)}</div><div className="review-grid review-grid--compact"><ReviewRow label="Primary revenue source" value={getServiceLabelById(data.primaryRevenueSource)} /><ReviewRow label="Strategic sales focus" value={getServiceLabelById(data.strategicSalesFocus)} /></div></ReviewGroup>
    <ReviewGroup title="Profitability" step={2} onEdit={onEdit}><div className="review-grid"><ReviewRow label="Gross profit margin" value={formatPercentage(data.grossProfitMargin)} important /><ReviewRow label="Operating or EBITDA margin" value={formatPercentage(data.ebitdaMargin)} important /><ReviewRow label="Annual depreciation charge" value={data.depreciationUnknown ? "Not sure" : data.annualDepreciation === null ? "Not provided" : formatCurrency(data.annualDepreciation)} /></div></ReviewGroup>
    <div className="review-submit"><p>No information will leave this browser.</p><button type="button" className="primary-button" onClick={onComplete}>Build my five-year outlook<span aria-hidden="true">↗</span></button></div>
  </div>;
}
