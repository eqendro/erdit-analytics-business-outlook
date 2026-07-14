"use client";

import { useState } from "react";
import { Container } from "@/components/Container";
import { Eyebrow } from "@/components/Eyebrow";
import { FORECAST_ACCESS_MODE, type ForecastAccessMode } from "@/config/commercialAccess";
import { formatCurrency, formatPercentage } from "@/lib/forecastFormatters";
import type { ForecastResult, ScenarioName } from "@/lib/forecast/types";
import { EmailUnlockPanel } from "./EmailUnlockPanel";
import { ForecastObservations } from "./ForecastObservations";
import { ForecastSummaryCards } from "./ForecastSummaryCards";
import { ForecastTable } from "./ForecastTable";
import { ProfitabilityVisual } from "./ProfitabilityVisual";
import { RevenueScenarioChart } from "./RevenueScenarioChart";
import { ScenarioSelector } from "./ScenarioSelector";

function ResultsIntroduction({ mode }: { mode: ForecastAccessMode }) {
  return <section className="results-hero"><Container><Eyebrow>Your five-year outlook</Eyebrow><h2>A view of what<em>growth could mean.</em></h2><p>This indicative outlook applies simplified scenario assumptions to the information you provided. It is designed to support an initial commercial discussion rather than replace a detailed financial forecast.</p><p className="prototype-mode"><strong>Internal prototype mode:</strong> {mode === "email-gated" ? "Email required before full results" : "Full results before email"}</p></Container></section>;
}

function CurrentBusinessSnapshot({ result, limited = false }: { result: ForecastResult; limited?: boolean }) {
  const metrics = result.startingMetrics;
  const complete = [
    ["Total revenue", formatCurrency(metrics.totalRevenue)],
    ["Last-12-month recurring revenue", formatCurrency(metrics.recurringRevenue)],
    ["Current annualised MRR", formatCurrency(metrics.annualisedMRR), "Run-rate indicator"],
    ["Recurring revenue percentage", formatPercentage(metrics.recurringRevenuePercentage * 100, 1)],
    ["Current gross profit", formatCurrency(metrics.currentGrossProfit)],
    ["Current EBITDA", formatCurrency(metrics.currentEBITDA)],
  ];
  const cards = limited ? complete.slice(0, 3) : complete;
  return <section className={`snapshot-section${limited ? " snapshot-section--limited" : ""}`}><div className="section-heading"><p>Starting position</p><h3>Current business snapshot</h3></div><div className="snapshot-grid">{cards.map(([label,value,note]) => <article key={label}><span>{label}</span><strong>{value}</strong>{note && <small>{note}</small>}</article>)}</div>{!limited && <div className="snapshot-foot"><span>Current EBITDA margin <strong>{formatPercentage(metrics.ebitdaMargin * 100, 1)}</strong></span><span>Top-five concentration <strong>{metrics.topFiveConcentration === null ? "Not provided" : formatPercentage(metrics.topFiveConcentration * 100, 1)}</strong></span></div>}</section>;
}

function HeadlineInsight({ result }: { result: ForecastResult }) {
  const insight = result.observations[0];
  return <section className="headline-insight"><span aria-hidden="true">01</span><div><p>What stands out first</p><h3>{insight.title}</h3><p>{insight.body}</p></div></section>;
}

function LockedForecastPreview() {
  return <section className="locked-forecast" aria-labelledby="locked-heading"><div><p>Three scenarios prepared</p><h3 id="locked-heading">Your scenario outlook is ready</h3><p>Unlock the complete analysis to compare five-year revenue, profitability and commercial observations.</p></div><div className="locked-lines" aria-hidden="true"><span/><span/><span/><i>Exact forecast values protected</i></div></section>;
}

function FullForecastContent({ result, selected, onSelected }: { result: ForecastResult; selected: ScenarioName; onSelected: (name: ScenarioName) => void }) {
  const scenario = result.scenarios[selected];
  return <>
    <section className="scenario-section"><div className="section-heading"><p>Illustrative cases</p><h3>Compare the scenario range</h3></div><ScenarioSelector selected={selected} onChange={onSelected} /><ForecastSummaryCards scenario={scenario} starting={result.startingMetrics} /></section>
    <div className="results-visuals"><RevenueScenarioChart result={result} selected={selected} /><ProfitabilityVisual scenario={scenario} starting={result.startingMetrics} /></div>
    <ForecastTable scenario={scenario} starting={result.startingMetrics} />
    <ForecastObservations observations={result.observations} />
  </>;
}

function BookingCallToAction({ onReturnToInputs }: { onReturnToInputs: () => void }) {
  return <section className="booking-panel"><p className="unlock-kicker">Continue the conversation</p><h3>Discuss the assumptions behind your outlook</h3><p>Explore the revenue mix, customer concentration, margin profile and scenario assumptions in more detail.</p><div><a href="#" className="primary-button">Request a discussion <span aria-hidden="true">↗</span></a><button type="button" className="back-button" onClick={onReturnToInputs}>Return to my inputs</button></div></section>;
}

function ResultsDisclaimer() {
  return <section className="results-disclaimer"><h3>Important information</h3><p>This outlook is illustrative and is based solely on information entered into the prototype and simplified assumptions. It is not a detailed financial forecast, valuation, transaction recommendation, investment advice, tax advice or assurance engagement. Actual results may differ materially.</p><p>Indicative operating cash generation is based on a simplified EBITDA-to-cash conversion assumption and does not include a detailed assessment of working capital, capital expenditure, tax, financing or distributions.</p></section>;
}

export function ForecastResults({ result, onReturnToInputs }: { result: ForecastResult; onReturnToInputs: () => void }) {
  const mode = FORECAST_ACCESS_MODE;
  const [selected, setSelected] = useState<ScenarioName>("expected");
  const [reportUnlocked, setReportUnlocked] = useState(mode === "full-results-first");
  const [contactConfirmed, setContactConfirmed] = useState(false);
  const gated = mode === "email-gated";
  function handleContactSubmit() {
    setContactConfirmed(true);
    if (gated) setReportUnlocked(true);
  }

  // In production, commercially sensitive forecast results must be protected server-side. Client-side hiding alone is not a security control.
  return <div className="results-page"><ResultsIntroduction mode={mode} /><Container>
    {gated && !reportUnlocked ? <>
      <CurrentBusinessSnapshot result={result} limited />
      <HeadlineInsight result={result} />
      <LockedForecastPreview />
      <section className="unlock-section"><EmailUnlockPanel mode={mode} confirmed={contactConfirmed} onValidSubmit={handleContactSubmit} /></section>
      <ResultsDisclaimer />
    </> : <>
      {gated && contactConfirmed && <section className="unlock-section unlock-section--confirmation"><EmailUnlockPanel mode={mode} confirmed onValidSubmit={handleContactSubmit} /></section>}
      <CurrentBusinessSnapshot result={result} />
      <FullForecastContent result={result} selected={selected} onSelected={setSelected} />
      {!gated && <section className="unlock-section"><EmailUnlockPanel mode={mode} confirmed={contactConfirmed} onValidSubmit={handleContactSubmit} /></section>}
      <BookingCallToAction onReturnToInputs={onReturnToInputs} />
      <ResultsDisclaimer />
    </>}
  </Container></div>;
}
