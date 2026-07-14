import type { ReactNode } from "react";

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return <a className="primary-button" href={href}>{children}<span aria-hidden="true">↗</span></a>;
}

export function SecondaryTextLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="text-link" href={href}>{children} <span aria-hidden="true">→</span></a>;
}
