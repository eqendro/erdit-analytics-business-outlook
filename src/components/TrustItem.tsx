export function TrustItem({ children }: { children: string }) {
  return <li className="trust-item"><span aria-hidden="true">✓</span>{children}</li>;
}
