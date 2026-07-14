import { Eyebrow } from "@/components/Eyebrow";

export function CompletionState({ onReturn }: { onReturn: () => void }) {
  return <div className="completion-state"><div className="completion-mark" aria-hidden="true">✓</div><Eyebrow>Information received</Eyebrow><h3>Thank you. Your outlook inputs are ready.</h3><p>In the next development stage, these responses will be converted into Conservative, Expected and Upside five-year scenarios.</p><p className="prototype-notice"><span aria-hidden="true">i</span>No information has been submitted or stored outside this browser.</p><button type="button" className="secondary-button" onClick={onReturn}>Return to review</button></div>;
}
