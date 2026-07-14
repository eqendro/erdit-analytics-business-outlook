"use client";

import { useCallback, useRef, useState } from "react";
import { Container } from "@/components/Container";
import { Eyebrow } from "@/components/Eyebrow";
import { getServiceLabelById } from "@/lib/forecastFormatters";
import { calculateForecast } from "@/lib/forecast/calculateForecast";
import type { ForecastResult } from "@/lib/forecast/types";
import { initialForecastFormData, type ForecastFormData } from "@/types/forecast";
import { ForecastProcessing } from "./ForecastProcessing";
import { ForecastResults } from "./ForecastResults";
import { FormField } from "./FormField";
import { NumericInput } from "./NumericInput";
import { QuestionnaireProgress } from "./QuestionnaireProgress";
import { ReviewSummary } from "./ReviewSummary";
import { ServiceSelector } from "./ServiceSelector";

type FieldErrors = Partial<Record<keyof ForecastFormData | "services", string>>;

const stepCopy = [
  { eyebrow: "01 — Revenue and customers", title: "Your recurring revenue base", body: "Tell us about the scale and composition of your current contracted revenue. Approximate figures are sufficient for this initial outlook." },
  { eyebrow: "02 — Services and sector focus", title: "Your technology proposition", body: "Select the services included in your current customer proposition. You can choose more than one category and service." },
  { eyebrow: "03 — Profitability", title: "Your current profitability", body: "Provide approximate current margins. These figures will support the indicative forecast assumptions shown in the next stage." },
  { eyebrow: "04 — Review and confirm", title: "Let us check what we have understood", body: "Review the information below before we build your indicative five-year outlook." },
];

export function ForecastQuestionnaire() {
  const [data, setData] = useState<ForecastFormData>(initialForecastFormData);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [view, setView] = useState<"questionnaire" | "processing" | "results">("questionnaire");
  const [forecast, setForecast] = useState<ForecastResult | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function update<K extends keyof ForecastFormData>(key: K, value: ForecastFormData[K]) {
    setData((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function updateServices(ids: string[]) {
    setData((current) => ({
      ...current,
      selectedServices: ids,
      primaryRevenueSource: ids.includes(current.primaryRevenueSource) ? current.primaryRevenueSource : "",
      strategicSalesFocus: ids.includes(current.strategicSalesFocus) ? current.strategicSalesFocus : "",
    }));
    setErrors((current) => ({ ...current, services: undefined, selectedServices: undefined }));
  }

  function validateStep(): FieldErrors {
    const next: FieldErrors = {};
    if (step === 0) {
      if (data.totalRevenue === null || data.totalRevenue <= 0) next.totalRevenue = "Enter revenue greater than zero.";
      else if (data.totalRevenue > 1_000_000_000) next.totalRevenue = "Revenue must not exceed £1,000,000,000.";
      if (data.recurringRevenue === null || data.recurringRevenue < 0) next.recurringRevenue = "Enter recurring revenue of zero or more.";
      else if (data.totalRevenue !== null && data.recurringRevenue > data.totalRevenue) next.recurringRevenue = "Recurring revenue cannot exceed total revenue.";
      if (data.currentMRR === null || data.currentMRR <= 0) next.currentMRR = "Enter contracted MRR greater than zero.";
      if (data.recurringCustomers === null || data.recurringCustomers < 1 || data.recurringCustomers > 1_000_000 || !Number.isInteger(data.recurringCustomers)) next.recurringCustomers = "Enter a whole number between 1 and 1,000,000.";
      if (!data.concentrationUnknown && (data.topFiveConcentration === null || data.topFiveConcentration < 0 || data.topFiveConcentration > 100)) next.topFiveConcentration = "Enter a percentage between 0 and 100, or select Not sure.";
    }
    if (step === 1) {
      if (data.selectedServices.length === 0) next.services = "Select at least one service to continue.";
      if (!data.primaryRevenueSource) next.primaryRevenueSource = "Select your primary revenue source.";
      if (!data.strategicSalesFocus) next.strategicSalesFocus = "Select your current strategic focus.";
    }
    if (step === 2) {
      if (data.grossProfitMargin === null || data.grossProfitMargin < 0 || data.grossProfitMargin > 100) next.grossProfitMargin = "Enter a gross profit margin between 0 and 100%.";
      if (data.ebitdaMargin === null || data.ebitdaMargin < -50 || data.ebitdaMargin > 60) next.ebitdaMargin = "Enter an EBITDA margin between -50% and 60%.";
      if (!data.depreciationUnknown && data.annualDepreciation !== null && data.annualDepreciation < 0) next.annualDepreciation = "Depreciation cannot be negative.";
    }
    return next;
  }

  function focusPanel() {
    requestAnimationFrame(() => { panelRef.current?.focus(); });
  }

  function continueStep() {
    const nextErrors = validateStep();
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      requestAnimationFrame(() => {
        const targetId = firstError === "services" ? "service-selection" : firstError;
        document.getElementById(targetId)?.focus();
      });
      return;
    }
    setStep((current) => Math.min(3, current + 1));
    focusPanel();
  }

  function changeStep(nextStep: number) {
    setStep(nextStep);
    setErrors({});
    setView("questionnaire");
    setForecast(null);
    focusPanel();
  }

  const copy = stepCopy[step];
  const selectedOptions = data.selectedServices.map((id) => ({ id, label: getServiceLabelById(id) }));
  const depreciationWarning = !data.depreciationUnknown && data.annualDepreciation !== null && data.totalRevenue !== null && data.annualDepreciation > data.totalRevenue;

  function buildForecast() {
    setForecast(calculateForecast(data));
    setView("processing");
  }

  const showResults = useCallback(() => setView("results"), []);

  if (view === "processing" && forecast) return <ForecastProcessing onComplete={showResults} />;
  if (view === "results" && forecast) return <ForecastResults result={forecast} onReturnToInputs={() => changeStep(3)} />;

  return <section className="questionnaire-section" id="forecast-start" aria-labelledby="questionnaire-heading"><Container><><QuestionnaireProgress currentStep={step} /><div className="questionnaire-layout"><aside className="questionnaire-intro"><Eyebrow>{copy.eyebrow}</Eyebrow><h2 id="questionnaire-heading">{copy.title}</h2><p>{copy.body}</p>{step === 3 && <p className="intro-analyst-note analyst-note" aria-hidden="true">Your submitted figures, summarised.</p>}<div className="step-meter" aria-hidden="true"><span style={{ width: `${((step + 1) / 4) * 100}%` }} /></div><small>Step {step + 1} of 4</small></aside><div className={`questionnaire-card${step === 3 ? " questionnaire-card--review" : ""}`} tabIndex={-1} ref={panelRef} key={step}>
        {step === 0 && <div className="fields-stack">
          <FormField id="totalRevenue" label="What was your total revenue during the last 12 months?" required helper="Use the latest completed 12-month period." error={errors.totalRevenue}><NumericInput id="totalRevenue" value={data.totalRevenue} onChange={(value) => update("totalRevenue", value)} prefix="£" invalid={Boolean(errors.totalRevenue)} /></FormField>
          <FormField id="recurringRevenue" label="What was your total recurring revenue during the last 12 months?" required helper="Include contracted subscriptions, retained services and other recurring billing." error={errors.recurringRevenue}><NumericInput id="recurringRevenue" value={data.recurringRevenue} onChange={(value) => update("recurringRevenue", value)} prefix="£" invalid={Boolean(errors.recurringRevenue)} /></FormField>
          <FormField id="currentMRR" label="What is your current contracted monthly recurring revenue?" required helper="Use the latest completed month of billing." error={errors.currentMRR}><NumericInput id="currentMRR" value={data.currentMRR} onChange={(value) => update("currentMRR", value)} prefix="£" invalid={Boolean(errors.currentMRR)} /></FormField>
          <FormField id="recurringCustomers" label="How many recurring contracted customers do you currently serve?" required helper="An approximate figure is sufficient." error={errors.recurringCustomers}><NumericInput id="recurringCustomers" value={data.recurringCustomers} onChange={(value) => update("recurringCustomers", value)} integer invalid={Boolean(errors.recurringCustomers)} /></FormField>
          <FormField id="topFiveConcentration" label="What percentage of current MRR comes from your five largest customers?" required helper="An estimate is sufficient, or select Not sure." error={errors.topFiveConcentration}><NumericInput id="topFiveConcentration" value={data.topFiveConcentration} onChange={(value) => { update("topFiveConcentration", value); update("concentrationUnknown", false); }} suffix="%" disabled={data.concentrationUnknown} invalid={Boolean(errors.topFiveConcentration)} /><label className="unknown-option"><input type="checkbox" checked={data.concentrationUnknown} onChange={(event) => { update("concentrationUnknown", event.target.checked); if (event.target.checked) update("topFiveConcentration", null); }} /><span aria-hidden="true">{data.concentrationUnknown ? "✓" : ""}</span>Not sure</label></FormField>
        </div>}
        {step === 1 && <div className="fields-stack"><div id="service-selection" tabIndex={-1}><ServiceSelector selected={data.selectedServices} onChange={updateServices} error={errors.services} /></div><FormField id="primaryRevenueSource" label="Which service currently generates the largest share of your revenue?" required error={errors.primaryRevenueSource}><select id="primaryRevenueSource" value={data.primaryRevenueSource} onChange={(event) => update("primaryRevenueSource", event.target.value)} aria-invalid={Boolean(errors.primaryRevenueSource)} aria-describedby="primaryRevenueSource-description"><option value="">Select primary revenue source</option>{selectedOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}</select></FormField><FormField id="strategicSalesFocus" label="Which technology or service are you principally focused on selling now?" required error={errors.strategicSalesFocus}><select id="strategicSalesFocus" value={data.strategicSalesFocus} onChange={(event) => update("strategicSalesFocus", event.target.value)} aria-invalid={Boolean(errors.strategicSalesFocus)} aria-describedby="strategicSalesFocus-description"><option value="">Select current strategic focus</option>{selectedOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}</select></FormField></div>}
        {step === 2 && <div className="fields-stack profitability-fields"><FormField id="grossProfitMargin" label="What is your current gross profit margin?" required helper="Gross profit divided by revenue." error={errors.grossProfitMargin}><NumericInput id="grossProfitMargin" value={data.grossProfitMargin} onChange={(value) => update("grossProfitMargin", value)} suffix="%" invalid={Boolean(errors.grossProfitMargin)} /></FormField><FormField id="ebitdaMargin" label="What is your current operating or EBITDA margin?" required helper="Operating profitability before interest, tax, depreciation and amortisation." error={errors.ebitdaMargin}><NumericInput id="ebitdaMargin" value={data.ebitdaMargin} onChange={(value) => update("ebitdaMargin", value)} suffix="%" allowNegative invalid={Boolean(errors.ebitdaMargin)} /></FormField><FormField id="annualDepreciation" label="What is your approximate annual depreciation charge?" helper={depreciationWarning ? "Warning: this exceeds total revenue. You can continue if this is intentional." : "You may leave this as Not sure for the initial outlook."} error={errors.annualDepreciation}><NumericInput id="annualDepreciation" value={data.annualDepreciation} onChange={(value) => { update("annualDepreciation", value); update("depreciationUnknown", false); }} prefix="£" disabled={data.depreciationUnknown} invalid={Boolean(errors.annualDepreciation)} /><label className="unknown-option"><input type="checkbox" checked={data.depreciationUnknown} onChange={(event) => { update("depreciationUnknown", event.target.checked); if (event.target.checked) update("annualDepreciation", null); }} /><span aria-hidden="true">{data.depreciationUnknown ? "✓" : ""}</span>Not sure</label></FormField></div>}
        {step === 3 && <ReviewSummary data={data} onEdit={changeStep} onComplete={buildForecast} />}
        {step < 3 && <div className="form-navigation">{step > 0 ? <button type="button" className="back-button" onClick={() => changeStep(step - 1)}>← Back</button> : <span />}<button type="button" className="primary-button" onClick={continueStep}>{step === 2 ? "Review my answers" : "Continue"}<span aria-hidden="true">→</span></button></div>}
      </div></div></></Container></section>;
}
