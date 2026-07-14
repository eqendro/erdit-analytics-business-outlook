import { scenarioAssumptions } from "@/config/forecastAssumptions";
import type { ScenarioName } from "@/lib/forecast/types";

const names: ScenarioName[] = ["conservative", "expected", "upside"];

export function ScenarioSelector({ selected, onChange }: { selected: ScenarioName; onChange: (name: ScenarioName) => void }) {
  return <div className="scenario-selector" role="radiogroup" aria-label="Forecast scenario">{names.map((name) => { const item = scenarioAssumptions[name]; const active = name === selected; return <button type="button" role="radio" aria-checked={active} className={`scenario-option scenario-option--${name}${active ? " scenario-option--active" : ""}`} onClick={() => onChange(name)} key={name}><span className="scenario-marker" aria-hidden="true">{active ? "✓" : ""}</span><span><strong>{item.label}</strong><small>{item.description}</small></span></button>; })}</div>;
}
