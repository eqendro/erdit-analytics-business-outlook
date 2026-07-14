"use client";

import { useEffect, useRef, useState } from "react";
import type { ForecastAccessMode } from "@/config/commercialAccess";

type ContactErrors = { name?: string; email?: string; consent?: string };

export function EmailUnlockPanel({ mode, confirmed, onValidSubmit }: { mode: ForecastAccessMode; confirmed: boolean; onValidSubmit: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<ContactErrors>({});
  const confirmationRef = useRef<HTMLDivElement>(null);
  const gated = mode === "email-gated";

  useEffect(() => {
    if (confirmed) confirmationRef.current?.focus();
  }, [confirmed]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: ContactErrors = {};
    if (!name.trim()) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid business email.";
    if (!consent) next.consent = "Confirm your consent to continue.";
    setErrors(next);
    if (Object.keys(next).length === 0) onValidSubmit();
  }

  if (confirmed) return <div className="contact-confirmation" ref={confirmationRef} tabIndex={-1}>
    <p className="unlock-kicker">{gated ? "Outlook unlocked" : "Delivery details confirmed"}</p>
    <h3>{gated ? "Your complete five-year outlook" : "Your delivery details are ready"}</h3>
    <p>{gated ? "The full scenario analysis is now available below. In the production version, a branded copy would also be sent to the business email provided." : "In the production version, a branded copy would be sent to the business email provided."}</p>
    <div className="unlock-notice">No information is transmitted or stored outside this browser in the current prototype.</div>
  </div>;

  return <div className="contact-capture"><form onSubmit={submit} noValidate>
    <p className="unlock-kicker">{gated ? "Complete outlook" : "Keep a copy"}</p>
    <h3>{gated ? "Unlock your complete outlook" : "Receive your outlook by email"}</h3>
    <p>{gated ? "Enter your details to view the full Conservative, Expected and Upside scenarios, including revenue, profitability and commercial observations." : "Enter your details to receive a branded copy of your five-year outlook and continue the discussion."}</p>
    <label>Your name<input value={name} onChange={(event) => setName(event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby="contact-name-error" /></label>{errors.name && <small id="contact-name-error" className="field-error">! {errors.name}</small>}
    <label>Business email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby="contact-email-error" /></label>{errors.email && <small id="contact-email-error" className="field-error">! {errors.email}</small>}
    <label className="consent-label"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />I consent to provide these details for this prototype demonstration.</label>{errors.consent && <small className="field-error">! {errors.consent}</small>}
    <button type="submit" className="primary-button">{gated ? "Unlock my complete outlook" : "Send me the full outlook"}<span aria-hidden="true">→</span></button>
    <small className="local-only-note">No information is transmitted or stored outside this browser in the current prototype.</small>
  </form></div>;
}
