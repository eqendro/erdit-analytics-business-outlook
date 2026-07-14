"use client";

import { useState } from "react";

type NumericInputProps = {
  id: string;
  value: number | null;
  onChange: (value: number | null) => void;
  prefix?: string;
  suffix?: string;
  allowNegative?: boolean;
  integer?: boolean;
  disabled?: boolean;
  invalid?: boolean;
};

function displayValue(value: number | null, integer: boolean) {
  if (value === null) return "";
  return new Intl.NumberFormat("en-GB", { maximumFractionDigits: integer ? 0 : 2 }).format(value);
}

export function NumericInput({ id, value, onChange, prefix, suffix, allowNegative = false, integer = false, disabled = false, invalid = false }: NumericInputProps) {
  const [text, setText] = useState(() => displayValue(value, integer));
  const [focused, setFocused] = useState(false);

  function handleChange(raw: string) {
    const negative = allowNegative && raw.trim().startsWith("-");
    let clean = raw.replace(/[^0-9.]/g, "");
    const decimalIndex = clean.indexOf(".");
    if (integer && decimalIndex >= 0) clean = clean.slice(0, decimalIndex);
    else if (decimalIndex >= 0) clean = clean.slice(0, decimalIndex + 1) + clean.slice(decimalIndex + 1).replaceAll(".", "");
    const nextText = `${negative ? "-" : ""}${clean}`;
    setText(nextText);
    if (nextText === "" || nextText === "-" || nextText === ".") onChange(null);
    else {
      const parsed = Number(nextText);
      onChange(Number.isFinite(parsed) ? parsed : null);
    }
  }

  return <div className={`numeric-control${disabled ? " numeric-control--disabled" : ""}`}>
    {prefix && <span>{prefix}</span>}
    <input id={id} type="text" value={focused ? text : displayValue(value, integer)} disabled={disabled} inputMode={allowNegative ? "text" : integer ? "numeric" : "decimal"} autoComplete="off" aria-invalid={invalid} aria-describedby={`${id}-description`} onFocus={() => { setFocused(true); setText(value === null ? "" : String(value)); }} onChange={(event) => handleChange(event.target.value)} onBlur={() => setFocused(false)} />
    {suffix && <span>{suffix}</span>}
  </div>;
}
