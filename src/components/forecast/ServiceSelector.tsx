"use client";

import { useState } from "react";
import { serviceCategories } from "@/config/services";

export function ServiceSelector({ selected, onChange, error }: { selected: string[]; onChange: (ids: string[]) => void; error?: string }) {
  const [expanded, setExpanded] = useState<string | null>(serviceCategories[0].id);
  function toggleService(id: string) {
    onChange(selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]);
  }
  return <fieldset className="service-selector" aria-describedby={error ? "services-error" : undefined}><legend className="sr-only">Select services in your customer proposition</legend>{serviceCategories.map((category) => {
    const open = expanded === category.id;
    const count = category.services.filter((service) => selected.includes(service.id)).length;
    return <div className={`service-category${open ? " service-category--open" : ""}`} key={category.id}><button type="button" className="category-toggle" aria-expanded={open} aria-controls={`services-${category.id}`} onClick={() => setExpanded(open ? null : category.id)}><span><strong>{category.label}</strong><small>{category.shortDescription}</small></span><span className="category-count">{count} selected</span><span className="expand-icon" aria-hidden="true">{open ? "−" : "+"}</span></button>{open && <div id={`services-${category.id}`} className="service-options">{category.services.map((service) => { const checked = selected.includes(service.id); return <label className={checked ? "service-option service-option--selected" : "service-option"} key={service.id}><input type="checkbox" checked={checked} onChange={() => toggleService(service.id)} /><span className="check-mark" aria-hidden="true">{checked ? "✓" : ""}</span>{service.label}</label>; })}</div>}</div>;
  })}{error && <p className="field-message field-error" id="services-error"><span aria-hidden="true">!</span>{error}</p>}</fieldset>;
}
