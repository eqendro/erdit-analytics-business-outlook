import type { ForecastObservation } from "@/lib/forecast/types";

export function ForecastObservations({ observations }: { observations: ForecastObservation[] }) {
  return <section className="observations-section"><div className="section-heading"><p>Commercial observations</p><h3>What stands out</h3></div><div className="observation-list">{observations.map((item,index) => <article key={item.id} className={`observation observation--${item.tone}`}><span className="observation-number">0{index + 1}</span><div><small>{item.category}</small><h4>{item.title}</h4><p>{item.body}</p></div></article>)}</div></section>;
}
