import type { ReactNode } from "react";

export function FormField({ id, label, helper, error, required = false, children }: { id: string; label: string; helper?: string; error?: string; required?: boolean; children: ReactNode }) {
  const descriptionId = `${id}-description`;
  return <div className="form-field"><label htmlFor={id}>{label}{required && <span className="required-label">Required</span>}</label>{children}<div id={descriptionId} className={error ? "field-message field-error" : "field-message"}>{error ? <><span aria-hidden="true">!</span>{error}</> : helper}</div></div>;
}
