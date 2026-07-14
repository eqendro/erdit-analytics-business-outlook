"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { Eyebrow } from "@/components/Eyebrow";

const messages = [
  "Annualising recurring revenue",
  "Reviewing revenue momentum",
  "Applying concentration sensitivity",
  "Building three scenarios",
  "Estimating profitability and cash conversion",
  "Your outlook is ready",
];

export function ForecastProcessing({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const timers = messages.slice(1).map((_, index) => window.setTimeout(() => setStage(index + 1), (index + 1) * 700));
    const completeTimer = window.setTimeout(onComplete, 3850);
    return () => { timers.forEach(window.clearTimeout); window.clearTimeout(completeTimer); };
  }, [onComplete]);
  return <section className="processing-section" aria-live="polite"><Container><div className="processing-panel"><Eyebrow>Your outlook</Eyebrow><div className="processing-figure" aria-hidden="true">{[0,1,2,3,4].map((point) => <span key={point} className={point <= stage ? "point-active" : ""} />)}</div><p className="processing-count">0{Math.min(stage + 1, 5)}</p><h2>{messages[stage]}</h2><div className="processing-line"><span style={{ width: `${Math.min(((stage + 1) / 5) * 100, 100)}%` }} /></div><p className="processing-disclaimer">Illustrative scenario model based on the information provided.</p></div></Container></section>;
}
