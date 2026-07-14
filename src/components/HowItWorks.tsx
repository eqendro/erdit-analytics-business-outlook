import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";

export function HowItWorks() {
  return <section className="how-section" id="how-it-works" aria-labelledby="how-title"><Container className="how-grid"><div className="analysis-motif" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><span className="motif-dot"/><span className="motif-label">5Y</span></div><div className="how-copy"><Eyebrow>A simple starting point</Eyebrow><h2 id="how-title">A clearer view of<em>what growth could mean.</em></h2><p>The tool converts a small number of operating inputs into a simple scenario-based outlook. It is designed to support an initial conversation, not replace a detailed financial forecast.</p><ol className="process-list"><li><span>01</span>Tell us about your business</li><li><span>02</span>Review the assumptions</li><li><span>03</span>Receive your indicative outlook</li></ol></div></Container></section>;
}
